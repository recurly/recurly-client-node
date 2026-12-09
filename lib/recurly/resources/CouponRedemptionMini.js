/* istanbul ignore file */
/**
 * This file is automatically created by Recurly's OpenAPI generation process
 * and thus any edits you make by hand will be lost. If you wish to make a
 * change to this file, please create a Github issue explaining the changes you
 * need and we will usher them to the appropriate places.
 */
'use strict'

const Resource = require('../Resource')

/**
 * CouponRedemptionMini
 * @typedef {Object} CouponRedemptionMini
 * @prop {CouponMini} coupon
 * @prop {Date} createdAt - Created at
 * @prop {Date} discountPeriodEndsAt - The end of the current discount period for a draw_down application mode coupon with a time-limited duration. Null when the coupon does not use the draw_down application mode with a time-limited duration.
 * @prop {number} discounted - The amount that was discounted upon the application of the coupon, formatted with the currency.
 * @prop {string} id - Coupon Redemption ID
 * @prop {string} object - Will always be `coupon`.
 * @prop {number} remainingDiscount - The remaining discount budget of a draw_down application mode coupon, formatted with the currency. Null when the coupon does not use the draw_down application mode or its budget resets each billing period.
 * @prop {CouponRedemptionRemainingDuration} remainingDuration
 * @prop {string} state - Coupon Redemption state
 */
class CouponRedemptionMini extends Resource {
  static getSchema () {
    return {
      coupon: 'CouponMini',
      createdAt: Date,
      discountPeriodEndsAt: Date,
      discounted: Number,
      id: String,
      object: String,
      remainingDiscount: Number,
      remainingDuration: 'CouponRedemptionRemainingDuration',
      state: String
    }
  }
}

module.exports = CouponRedemptionMini
