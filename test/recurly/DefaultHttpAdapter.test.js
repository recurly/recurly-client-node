/* globals describe, it */

require('../test_helper')
const http = require('http')
const net = require('net')
const zlib = require('zlib')
const assert = require('assert').strict
const DefaultHttpAdapter = require('../../lib/recurly/DefaultHttpAdapter')
const { runSuite } = require('../../lib/recurly/HttpAdapterContract')

describe('DefaultHttpAdapter (contract suite)', () => {
  runSuite(
    () => new DefaultHttpAdapter({ timeout: 5000 }),
    ({ name, run }) => it(name, run)
  )
})

describe('DefaultHttpAdapter (ECONNRESET retry)', () => {
  it('retries once on ECONNRESET and resolves on second attempt', done => {
    let attempts = 0

    // First connection: accept, then immediately destroy (simulates ECONNRESET)
    // Second connection: serve a valid response
    const server = net.createServer((socket) => {
      attempts++
      if (attempts === 1) {
        socket.destroy()
      } else {
        socket.write(
          'HTTP/1.1 200 OK\r\n' +
          'Content-Type: application/json\r\n' +
          'Content-Length: 11\r\n' +
          'Connection: close\r\n' +
          '\r\n' +
          '{"ok":true}'
        )
        socket.end()
      }
    })

    server.listen(0, '127.0.0.1', async () => {
      const { address, port } = server.address()
      const adapter = new DefaultHttpAdapter({ timeout: 5000 })
      try {
        const resp = await adapter.execute('GET', `http://${address}:${port}/test`, {}, null)
        assert.equal(attempts, 2)
        assert.equal(resp.statusCode, 200)
        assert.equal(resp.body, '{"ok":true}')
        done()
      } catch (err) {
        done(err)
      } finally {
        server.close()
      }
    })
  })

  // First connection: send half of the body, then fail the client socket with
  // the error Node raises when it reads a connection reset.
  // Second connection: serve the full response.
  const resetMidBody = async (body, encodingHeader) => {
    const adapter = new DefaultHttpAdapter({ timeout: 1000 })
    let attempts = 0
    const resetClientSocket = () => {
      const [socket] = Object.values(adapter._agents['http:'].sockets)[0]
      socket.destroy(Object.assign(new Error('read ECONNRESET'), { code: 'ECONNRESET' }))
    }
    const server = net.createServer((socket) => {
      const firstAttempt = ++attempts === 1
      socket.on('error', () => {})
      socket.once('data', () => {
        socket.write(
          'HTTP/1.1 200 OK\r\n' +
          'Content-Type: application/json\r\n' +
          encodingHeader +
          `Content-Length: ${body.length}\r\n` +
          'Connection: close\r\n' +
          '\r\n'
        )
        if (firstAttempt) {
          socket.write(body.slice(0, Math.floor(body.length / 2)))
          setTimeout(resetClientSocket, 50)
        } else {
          socket.end(body)
        }
      })
    })

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const { address, port } = server.address()
    try {
      const resp = await adapter.execute('GET', `http://${address}:${port}/reset`, {}, null)
      return { attempts, resp }
    } finally {
      server.close()
    }
  }

  it('resolves with the retried response when a gzip-encoded body is reset mid-stream', async () => {
    const payload = '{"gzipped":true,"data":"' + 'x'.repeat(256) + '"}'
    const { attempts, resp } = await resetMidBody(zlib.gzipSync(Buffer.from(payload)), 'Content-Encoding: gzip\r\n')
    assert.equal(attempts, 2)
    assert.equal(resp.body, payload)
  })

  it('resolves with the retried response when an uncompressed body is reset mid-stream', async () => {
    const payload = '{"data":"' + 'x'.repeat(256) + '"}'
    const { attempts, resp } = await resetMidBody(Buffer.from(payload), '')
    assert.equal(attempts, 2)
    assert.equal(resp.body, payload)
  })
})

describe('DefaultHttpAdapter (gzip)', () => {
  it('decodes a gzip-encoded response body', done => {
    const payload = Buffer.from('{"gzipped":true}')
    const server = http.createServer((req, res) => {
      zlib.gzip(payload, (err, compressed) => {
        if (err) { res.writeHead(500, {}); res.end(''); return }
        res.writeHead(200, {
          'content-encoding': 'gzip',
          'content-type': 'application/json',
          'content-length': compressed.length
        })
        res.end(compressed)
      })
    })

    server.listen(0, '127.0.0.1', async () => {
      const { address, port } = server.address()
      const adapter = new DefaultHttpAdapter({ timeout: 5000 })
      try {
        const resp = await adapter.execute('GET', `http://${address}:${port}/gzip`, {}, null)
        assert.equal(resp.body, '{"gzipped":true}')
        done()
      } catch (err) {
        done(err)
      } finally {
        server.close()
      }
    })
  })

  it('rejects when a gzip-encoded response is truncated mid-stream', async () => {
    const compressed = zlib.gzipSync(Buffer.from('{"gzipped":true,"data":"' + 'x'.repeat(256) + '"}'))
    const truncated = compressed.slice(0, Math.floor(compressed.length / 2))
    const server = net.createServer((socket) => {
      socket.once('data', () => {
        socket.write(
          'HTTP/1.1 200 OK\r\n' +
          'Content-Encoding: gzip\r\n' +
          'Content-Type: application/json\r\n' +
          `Content-Length: ${compressed.length}\r\n` +
          'Connection: close\r\n' +
          '\r\n'
        )
        socket.write(truncated, () => socket.destroy())
      })
    })

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const { address, port } = server.address()
    const adapter = new DefaultHttpAdapter({ timeout: 500 })
    try {
      let error
      try {
        await adapter.execute('GET', `http://${address}:${port}/gzip-truncated`, {}, null)
      } catch (err) {
        error = err
      }
      assert(error, 'expected the request to reject')
      assert.equal(error.code, 'ECONNRESET')
    } finally {
      server.close()
    }
  })

  it('rejects when a deflate-encoded response is truncated mid-stream', async () => {
    const compressed = zlib.deflateSync(Buffer.from('{"deflated":true,"data":"' + 'x'.repeat(256) + '"}'))
    const truncated = compressed.slice(0, Math.floor(compressed.length / 2))
    const server = net.createServer((socket) => {
      socket.once('data', () => {
        socket.write(
          'HTTP/1.1 200 OK\r\n' +
          'Content-Encoding: deflate\r\n' +
          'Content-Type: application/json\r\n' +
          `Content-Length: ${compressed.length}\r\n` +
          'Connection: close\r\n' +
          '\r\n'
        )
        socket.write(truncated, () => socket.destroy())
      })
    })

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const { address, port } = server.address()
    const adapter = new DefaultHttpAdapter({ timeout: 500 })
    try {
      let error
      try {
        await adapter.execute('GET', `http://${address}:${port}/deflate-truncated`, {}, null)
      } catch (err) {
        error = err
      }
      assert(error, 'expected the request to reject')
      assert.equal(error.code, 'ECONNRESET')
    } finally {
      server.close()
    }
  })
})

describe('DefaultHttpAdapter (uncompressed)', () => {
  it('rejects with ECONNRESET when the response is truncated mid-stream', async () => {
    const server = net.createServer((socket) => {
      socket.once('data', () => {
        socket.write(
          'HTTP/1.1 200 OK\r\n' +
          'Content-Type: application/json\r\n' +
          'Content-Length: 100\r\n' +
          'Connection: close\r\n' +
          '\r\n'
        )
        socket.write('{"partial":', () => socket.destroy())
      })
    })

    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
    const { address, port } = server.address()
    const adapter = new DefaultHttpAdapter({ timeout: 500 })
    try {
      let error
      try {
        await adapter.execute('GET', `http://${address}:${port}/truncated`, {}, null)
      } catch (err) {
        error = err
      }
      assert(error, 'expected the request to reject')
      assert.equal(error.code, 'ECONNRESET')
    } finally {
      server.close()
    }
  })
})
