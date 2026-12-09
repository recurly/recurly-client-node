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
 * CouponRedemption
 * @typedef {Object} CouponRedemption
 * @prop {AccountMini} account - The Account on which the coupon was applied.
 * @prop {Coupon} coupon
 * @prop {Date} createdAt - Created at
 * @prop {string} currency - 3-letter ISO 4217 currency code.
 * @prop {Date} discountPeriodEndsAt - The end of the current discount period for a draw_down application mode coupon with a time-limited duration. Null when the coupon does not use the draw_down application mode with a time-limited duration.
 * @prop {number} discounted - The amount that was discounted upon the application of the coupon, formatted with the currency.
 * @prop {string} id - Coupon Redemption ID
 * @prop {string} object - Will always be `coupon`.
 * @prop {number} remainingDiscount - The remaining discount budget of a draw_down application mode coupon, formatted with the currency. Null when the coupon does not use the draw_down application mode or its budget resets each billing period.
 * @prop {CouponRedemptionRemainingDuration} remainingDuration
 * @prop {Date} removedAt - The date and time the redemption was removed from the account (un-redeemed).
 * @prop {string} state - Coupon Redemption state
 * @prop {string} subscriptionId - Subscription ID
 * @prop {Date} updatedAt - Last updated at
 * @prop {string} uuid - The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
 */
class CouponRedemption extends Resource {
  static getSchema () {
    return {
      account: 'AccountMini',
      coupon: 'Coupon',
      createdAt: Date,
      currency: String,
      discountPeriodEndsAt: Date,
      discounted: Number,
      id: String,
      object: String,
      remainingDiscount: Number,
      remainingDuration: 'CouponRedemptionRemainingDuration',
      removedAt: Date,
      state: String,
      subscriptionId: String,
      updatedAt: Date,
      uuid: String
    }
  }
}

module.exports = CouponRedemption
