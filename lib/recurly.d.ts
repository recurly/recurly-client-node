// Type definitions for recurly
// Project: recurly
// Definitions by: Developer Experience <dx@recurly.com>

export as namespace recurly;

export declare class Site {
  /**
   * Site ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  subdomain?: string | null;
  /**
   * This value is used to configure RecurlyJS to submit tokenized billing information.
   */
  publicApiKey?: string | null;
  /**
   * Mode
   */
  mode?: string | null;
  address?: Address | null;
  settings?: Settings | null;
  /**
   * A list of features enabled for the site.
   */
  features?: string[] | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class Address {
  /**
   * Phone number
   */
  phone?: string | null;
  /**
   * Street 1
   */
  street1?: string | null;
  /**
   * Street 2
   */
  street2?: string | null;
  /**
   * City
   */
  city?: string | null;
  /**
   * State or province.
   */
  region?: string | null;
  /**
   * Zip or postal code.
   */
  postalCode?: string | null;
  /**
   * Country, 2-letter ISO 3166-1 alpha-2 code.
   */
  country?: string | null;
  /**
   * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
   */
  geoCode?: string | null;

}

export declare class Settings {
  /**
   * - full:      Full Address (Street, City, State, Postal Code and Country) - streetzip: Street and Postal Code only - zip:       Postal Code only - none:      No Address 
   */
  billingAddressRequirement?: string | null;
  acceptedCurrencies?: string[] | null;
  /**
   * The default 3-letter ISO 4217 currency code.
   */
  defaultCurrency?: string | null;

}

export declare class Error {
  /**
   * Type
   */
  type?: string | null;
  /**
   * Message
   */
  message?: string | null;
  /**
   * Parameter specific errors
   */
  params?: object[] | null;

}

export declare class Account {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Accounts can be either active or inactive.
   */
  state?: string | null;
  /**
   * The unique token for automatically logging the account in to the hosted management pages. You may automatically log the user into their hosted management pages by directing the user to: `https://{subdomain}.recurly.com/account/{hosted_login_token}`.
   */
  hostedLoginToken?: string | null;
  /**
   * The shipping addresses on the account.
   */
  shippingAddresses?: ShippingAddress[] | null;
  /**
   * Indicates if the account has a subscription that is either active, canceled, future, or paused.
   */
  hasLiveSubscription?: boolean | null;
  /**
   * Indicates if the account has an active subscription.
   */
  hasActiveSubscription?: boolean | null;
  /**
   * Indicates if the account has a future subscription.
   */
  hasFutureSubscription?: boolean | null;
  /**
   * Indicates if the account has a canceled subscription.
   */
  hasCanceledSubscription?: boolean | null;
  /**
   * Indicates if the account has a paused subscription.
   */
  hasPausedSubscription?: boolean | null;
  /**
   * Indicates if the account has a past due invoice.
   */
  hasPastDueInvoice?: boolean | null;
  /**
   * When the account was created.
   */
  createdAt?: Date | null;
  /**
   * When the account was last changed.
   */
  updatedAt?: Date | null;
  /**
   * If present, when the account was last marked inactive.
   */
  deletedAt?: Date | null;
  /**
   * The unique identifier of the account. This cannot be changed once the account is created.
   */
  code?: string | null;
  /**
   * A secondary value for the account.
   */
  username?: string | null;
  /**
   * The email address used for communicating with this customer. The customer will also use this email address to log into your hosted account management pages. This value does not need to be unique.
   */
  email?: string | null;
  /**
   * Unique ID to identify the business entity assigned to the account. Available when the `Multiple Business Entities` feature is enabled.
   */
  overrideBusinessEntityId?: string | null;
  /**
   * Used to determine the language and locale of emails sent on behalf of the merchant to the customer.
   */
  preferredLocale?: string | null;
  /**
   * The [IANA time zone name](https://docs.recurly.com/docs/email-time-zones-and-time-stamps#supported-api-iana-time-zone-names) used to determine the time zone of emails sent on behalf of the merchant to the customer.
   */
  preferredTimeZone?: string | null;
  /**
   * Additional email address that should receive account correspondence. These should be separated only by commas. These CC emails will receive all emails that the `email` field also receives.
   */
  ccEmails?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  /**
   * The VAT number of the account (to avoid having the VAT applied). This is only used for manually collected invoices.
   */
  vatNumber?: string | null;
  /**
   * The tax status of the account. `true` exempts tax on the account, `false` applies tax on the account.
   */
  taxExempt?: boolean | null;
  /**
   * The tax exemption certificate number for the account. If the merchant has an integration for the Vertex tax provider, this optional value will be sent in any tax calculation requests for the account.
   */
  exemptionCertificate?: string | null;
  /**
   * The external accounts belonging to this account
   */
  externalAccounts?: ExternalAccount[] | null;
  /**
   * The UUID of the parent account associated with this account.
   */
  parentAccountId?: string | null;
  /**
   * An enumerable describing the billing behavior of the account, specifically whether the account is self-paying or will rely on the parent account to pay.
   */
  billTo?: string | null;
  /**
   * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
   */
  dunningCampaignId?: string | null;
  /**
   * Unique ID to identify an invoice template. Available when the site is on a Pro or Elite plan. Used to specify if a non-default invoice template will be used to generate invoices for the account. For sites without multiple invoice templates enabled, the default template will always be used.
   */
  invoiceTemplateId?: string | null;
  address?: Address | null;
  billingInfo?: BillingInfo | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * The Avalara AvaTax value that can be passed to identify the customer type for tax purposes. The range of values can be A - R (more info at Avalara). Value is case-sensitive.
   */
  entityUseCode?: string | null;
  /**
   * The preferred billing date for the account. This date will be used as the billing date for when activating new subscriptions on the account.
   */
  billDate?: Date | null;

}

export declare class ShippingAddress {
  /**
   * Shipping Address ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account ID
   */
  accountId?: string | null;
  nickname?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  email?: string | null;
  vatNumber?: string | null;
  phone?: string | null;
  street1?: string | null;
  street2?: string | null;
  city?: string | null;
  /**
   * State or province.
   */
  region?: string | null;
  /**
   * Zip or postal code.
   */
  postalCode?: string | null;
  /**
   * Country, 2-letter ISO 3166-1 alpha-2 code.
   */
  country?: string | null;
  /**
   * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
   */
  geoCode?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;

}

export declare class ExternalAccount {
  object?: string | null;
  /**
   * UUID of the external_account .
   */
  id?: string | null;
  /**
   * Represents the account code for the external account.
   */
  externalAccountCode?: string | null;
  /**
   * Represents the connection type. One of the connection types of your enabled App Connectors
   */
  externalConnectionType?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;

}

export declare class BillingInfo {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  accountId?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  address?: Address | null;
  /**
   * Customer's VAT number (to avoid having the VAT applied). This is only used for automatically collected invoices.
   */
  vatNumber?: string | null;
  valid?: boolean | null;
  paymentMethod?: PaymentMethod | null;
  /**
   * Most recent fraud result.
   */
  fraud?: FraudInfo | null;
  /**
   * The `primary_payment_method` field is used to indicate the primary billing info on the account. The first billing info created on an account will always become primary. This payment method will be used
   */
  primaryPaymentMethod?: boolean | null;
  /**
   * The `backup_payment_method` field is used to indicate a billing info as a backup on the account that will be tried if the initial billing info used for an invoice is declined.
   */
  backupPaymentMethod?: boolean | null;
  /**
   * Array of Payment Gateway References, each a reference to a third-party gateway object of varying types.
   */
  paymentGatewayReferences?: PaymentGatewayReferences[] | null;
  /**
   * When the billing information was created.
   */
  createdAt?: Date | null;
  /**
   * When the billing information was last changed.
   */
  updatedAt?: Date | null;
  updatedBy?: BillingInfoUpdatedBy | null;

}

export declare class PaymentMethod {
  object?: string | null;
  /**
   * Visa, MasterCard, American Express, Discover, JCB, etc.
   */
  cardType?: string | null;
  /**
   * Credit card number's first six digits.  For a tokenized wallet payment (`apple_pay`, `google_pay`, or `google_pay_device_pan`), this is the DPAN's (the wallet/device token's own number) first six digits, not the underlying card's (FPAN). 
   */
  firstSix?: string | null;
  /**
   * Credit card number's last four digits. Will refer to bank account if payment method is ACH.  For a tokenized wallet payment (`apple_pay`, `google_pay`, or `google_pay_device_pan`), this is the DPAN's last four digits, not the underlying card's (FPAN). 
   */
  lastFour?: string | null;
  /**
   * The IBAN bank account's last two digits.
   */
  lastTwo?: string | null;
  /**
   * Expiration month.
   */
  expMonth?: number | null;
  /**
   * Expiration year.
   */
  expYear?: number | null;
  /**
   * A token used in place of a credit card in order to perform transactions.
   */
  gatewayToken?: string | null;
  /**
   * The 2-letter ISO 3166-1 alpha-2 country code associated with the card's issuer, if known.
   */
  ccBinCountry?: string | null;
  /**
   * The funding source of the card, if known.
   */
  fundingSource?: string | null;
  /**
   * An identifier for a specific payment gateway.
   */
  gatewayCode?: string | null;
  /**
   * Gateway specific attributes associated with this PaymentMethod
   */
  gatewayAttributes?: GatewayAttributes | null;
  /**
   * Represents the card network preference associated with the billing info for dual badged cards. Must be a supported card network.
   */
  cardNetworkPreference?: string | null;
  /**
   * Billing Agreement identifier. Only present for Amazon or Paypal payment methods.
   */
  billingAgreementId?: string | null;
  /**
   * The name associated with the bank account.
   */
  nameOnAccount?: string | null;
  /**
   * The bank account type. Only present for ACH payment methods.
   */
  accountType?: string | null;
  /**
   * The bank account's routing number. Only present for ACH payment methods.
   */
  routingNumber?: string | null;
  /**
   * The bank name of this routing number.
   */
  routingNumberBank?: string | null;
  /**
   * Username of the associated payment method. Currently only associated with Venmo.
   */
  username?: string | null;

}

export declare class GatewayAttributes {
  /**
   * Used by Adyen and Braintree gateways. For Adyen the Shopper Reference value used when the external token was created. For Braintree the PayPal PayerID is populated in the response.
   */
  accountReference?: string | null;

}

export declare class FraudInfo {
  /**
   * Kount score
   */
  score?: number | null;
  /**
   * Kount decision
   */
  decision?: string | null;
  /**
   * Kount rules
   */
  riskRulesTriggered?: object | null;

}

export declare class PaymentGatewayReferences {
  /**
   * Reference value used when the external token was created. If a Stripe gateway or Ebanx gateway is used, this value will need to be accompanied by its reference_type.
   */
  token?: string | null;
  /**
   * The type of reference token. The value can be omitted for gateways that only support one type of token.
   */
  referenceType?: string | null;

}

export declare class BillingInfoUpdatedBy {
  /**
   * Customer's IP address when updating their billing information.
   */
  ip?: string | null;
  /**
   * Country, 2-letter ISO 3166-1 alpha-2 code matching the origin IP address, if known by Recurly.
   */
  country?: string | null;

}

export declare class CustomField {
  /**
   * Fields must be created in the UI before values can be assigned to them.
   */
  name?: string | null;
  /**
   * Any values that resemble a credit card number or security code (CVV/CVC) will be rejected.
   */
  value?: string | null;
  /**
   * The type of record this custom field was automatically copied from. Only present when the field was copied from another record.
   */
  sourceRecordType?: string | null;
  /**
   * The UUID of the record this custom field was automatically copied from. Only present when the field was copied from another record.
   */
  sourceRecordId?: string | null;

}

export declare class ErrorMayHaveTransaction {
  /**
   * Type
   */
  type?: string | null;
  /**
   * Message
   */
  message?: string | null;
  /**
   * Parameter specific errors
   */
  params?: object[] | null;
  /**
   * This is only included on errors with `type=transaction`.
   */
  transactionError?: TransactionError | null;

}

export declare class TransactionError {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Transaction ID
   */
  transactionId?: string | null;
  /**
   * Category
   */
  category?: string | null;
  /**
   * Code
   */
  code?: string | null;
  /**
   * Decline code
   */
  declineCode?: string | null;
  /**
   * Customer message
   */
  message?: string | null;
  /**
   * Merchant message
   */
  merchantAdvice?: string | null;
  /**
   * Returned when 3-D Secure authentication is required for a transaction. Pass this value to Recurly.js so it can continue the challenge flow.
   */
  threeDSecureActionTokenId?: string | null;
  /**
   * Fraud information
   */
  fraudInfo?: TransactionFraudInfo | null;

}

export declare class TransactionFraudInfo {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Kount score
   */
  score?: number | null;
  /**
   * Kount decision
   */
  decision?: string | null;
  /**
   * Kount transaction reference ID
   */
  reference?: string | null;
  /**
   * A list of fraud risk rules that were triggered for the transaction.
   */
  riskRulesTriggered?: FraudRiskRule[] | null;

}

export declare class FraudRiskRule {
  /**
   * The Kount rule number.
   */
  code?: string | null;
  /**
   * Description of why the rule was triggered
   */
  message?: string | null;

}

export declare class AccountAcquisition {
  /**
   * Account balance
   */
  cost?: AccountAcquisitionCost | null;
  /**
   * The channel through which the account was acquired.
   */
  channel?: string | null;
  /**
   * An arbitrary subchannel string representing a distinction/subcategory within a broader channel.
   */
  subchannel?: string | null;
  /**
   * An arbitrary identifier for the marketing campaign that led to the acquisition of this account.
   */
  campaign?: string | null;
  /**
   * Date the account was first created if different than the account.created_at. ie Importing accounts.
   */
  acquiredAt?: Date | null;
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * When the account acquisition data was created.
   */
  createdAt?: Date | null;
  /**
   * When the account acquisition data was last changed.
   */
  updatedAt?: Date | null;

}

export declare class AccountAcquisitionCost {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * The amount of the corresponding currency used to acquire the account.
   */
  amount?: number | null;

}

export declare class AccountMini {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The unique identifier of the account.
   */
  code?: string | null;
  /**
   * The email address used for communicating with this customer.
   */
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  parentAccountId?: string | null;
  billTo?: string | null;
  /**
   * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
   */
  dunningCampaignId?: string | null;

}

export declare class AccountBalance {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  pastDue?: boolean | null;
  balances?: AccountBalanceAmount[] | null;

}

export declare class AccountBalanceAmount {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Total amount the account is past due.
   */
  amount?: number | null;
  /**
   * Total amount for the prepayment credit invoices in a `processing` state on the account.
   */
  processingPrepaymentAmount?: number | null;
  /**
   * Total amount of the open balances on credit invoices for the account.
   */
  availableCreditAmount?: number | null;

}

export declare class Transaction {
  /**
   * Transaction ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
   */
  uuid?: string | null;
  /**
   * If this transaction is a refund (`type=refund`), this will be the ID of the original transaction on the invoice being refunded.
   */
  originalTransactionId?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * Must be sent for one-time transactions in order to provide context on which entity is submitting the transaction to ensure proper fraud checks are observed, such as 3DS. If the customer is in session, send `customer`. If this is a merchant initiated one-time transaction, send `merchant`.
   */
  initiator?: string | null;
  /**
   * Invoice mini details
   */
  invoice?: InvoiceMini | null;
  /**
   * This conditional parameter is useful for merchants in specific industries who need to submit one-time Merchant Initiated transactions in specific cases. Not all gateways support these methods, but will support a generic one-time Merchant Initiated transaction. Only use this if the initiator value is "merchant". Otherwise, it will be ignored.   - Incremental: Send `incremental` with an additional purchase if the original authorization amount is not sufficient to cover the costs of your service or product. For example, if the customer adds goods or services or there are additional expenses.   - No Show: Send `no_show` if you charge customers a fee due to an agreed-upon cancellation policy in your industry.   - Resubmission: Send `resubmission` if you need to attempt collection on a declined transaction. You may also use the force collection behavior which has the same effect.   - Service Extension: Send `service_extension` if you are in a service industry and the customer has increased/extended their service in some way. For example: adding a day onto a car rental agreement.   - Split Shipment: Send `split_shipment` if you sell physical product and need to split up a shipment into multiple transactions when the customer is no longer in session.   - Top Up: Send `top_up` if you process one-time transactions based on a pre-arranged agreement with your customer where there is a pre-arranged account balance that needs maintaining. For example, if the customer has agreed to maintain an account balance of 30.00 and their current balance is 20.00, the MIT amount would be at least 10.00 to meet that 30.00 threshold. 
   */
  merchantReasonCode?: string | null;
  /**
   * Invoice mini details
   */
  voidedByInvoice?: InvoiceMini | null;
  /**
   * If the transaction is charging or refunding for one or more subscriptions, these are their IDs.
   */
  subscriptionIds?: string[] | null;
  /**
   * - `authorization` – verifies billing information and places a hold on money in the customer's account. - `capture` – captures funds held by an authorization and completes a purchase. - `purchase` – combines the authorization and capture in one transaction. - `refund` – returns all or a portion of the money collected in a previous transaction to the customer. - `verify` – a $0 or $1 transaction used to verify billing information which is immediately voided. 
   */
  type?: string | null;
  /**
   * Describes how the transaction was triggered.
   */
  origin?: string | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * The description that gets sent to the gateway.
   */
  description?: string | null;
  /**
   * Total transaction amount sent to the payment gateway.
   */
  amount?: number | null;
  /**
   * The current transaction status. Note that the status may change, e.g. a `pending` transaction may become `declined` or `success` may later become `void`.
   */
  status?: string | null;
  /**
   * Did this transaction complete successfully?
   */
  success?: boolean | null;
  /**
   * Indicates if the transaction was completed using a backup payment
   */
  backupPaymentMethodUsed?: boolean | null;
  /**
   * Indicates if part or all of this transaction was refunded.
   */
  refunded?: boolean | null;
  billingAddress?: AddressWithName | null;
  /**
   * The method by which the payment was collected.
   */
  collectionMethod?: string | null;
  paymentMethod?: PaymentMethod | null;
  /**
   * Array of Payment Gateway References captured at transaction time, each a reference to a third-party gateway object of varying types.
   */
  paymentGatewayReferences?: PaymentGatewayReferences[] | null;
  /**
   * IP address provided when the billing information was collected:  - When the customer enters billing information into the Recurly.js or Hosted Payment Pages, Recurly records the IP address. - When the merchant enters billing information using the API, the merchant may provide an IP address. - When the merchant enters billing information using the UI, no IP address is recorded. 
   */
  ipAddressV4?: string | null;
  /**
   * Origin IP address country, 2-letter ISO 3166-1 alpha-2 code, if known by Recurly.
   */
  ipAddressCountry?: string | null;
  /**
   * Status code
   */
  statusCode?: string | null;
  /**
   * For declined (`success=false`) transactions, the message displayed to the merchant.
   */
  statusMessage?: string | null;
  /**
   * For declined (`success=false`) transactions, the message displayed to the customer.
   */
  customerMessage?: string | null;
  /**
   * Language code for the message
   */
  customerMessageLocale?: string | null;
  paymentGateway?: TransactionPaymentGateway | null;
  /**
   * Transaction message from the payment gateway.
   */
  gatewayMessage?: string | null;
  /**
   * Transaction reference number from the payment gateway.
   */
  gatewayReference?: string | null;
  /**
   * Transaction approval code from the payment gateway.
   */
  gatewayApprovalCode?: string | null;
  /**
   * For declined transactions (`success=false`), this field lists the gateway error code.
   */
  gatewayResponseCode?: string | null;
  /**
   * Time, in seconds, for gateway to process the transaction.
   */
  gatewayResponseTime?: number | null;
  /**
   * The values in this field will vary from gateway to gateway.
   */
  gatewayResponseValues?: object | null;
  /**
   * When processed, result from checking the CVV/CVC value on the transaction.
   */
  cvvCheck?: string | null;
  /**
   * When processed, result from checking the overall AVS on the transaction.
   */
  avsCheck?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;
  /**
   * Voided at
   */
  voidedAt?: Date | null;
  /**
   * Collected at, or if not collected yet, the time the transaction was created.
   */
  collectedAt?: Date | null;
  /**
   * Action result params to be used in Recurly-JS to complete a payment when using asynchronous payment methods, e.g., Boleto, iDEAL and Sofort.
   */
  actionResult?: object | null;
  /**
   * VAT number for the customer on this transaction. If the customer's Billing Info country is BR or AR, then this will be their Tax Identifier. For all other countries this will come from the VAT Number field in the Billing Info.
   */
  vatNumber?: string | null;
  /**
   * Fraud information
   */
  fraudInfo?: TransactionFraudInfo | null;
  /**
   * Next action values are used for any required customer follow-up action. Currently, this is supported for Ebanx when using Pix Automatico.
   */
  nextAction?: TransactionNextAction | null;

}

export declare class InvoiceMini {
  /**
   * Invoice ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Invoice number
   */
  number?: string | null;
  /**
   * Unique ID to identify the business entity assigned to the invoice. Available when the `Multiple Business Entities` feature is enabled.
   */
  businessEntityId?: string | null;
  /**
   * Invoice type
   */
  type?: string | null;
  /**
   * Invoice state
   */
  state?: string | null;

}

export declare class AddressWithName {
  /**
   * First name
   */
  firstName?: string | null;
  /**
   * Last name
   */
  lastName?: string | null;
  /**
   * Phone number
   */
  phone?: string | null;
  /**
   * Street 1
   */
  street1?: string | null;
  /**
   * Street 2
   */
  street2?: string | null;
  /**
   * City
   */
  city?: string | null;
  /**
   * State or province.
   */
  region?: string | null;
  /**
   * Zip or postal code.
   */
  postalCode?: string | null;
  /**
   * Country, 2-letter ISO 3166-1 alpha-2 code.
   */
  country?: string | null;
  /**
   * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
   */
  geoCode?: string | null;

}

export declare class TransactionPaymentGateway {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  type?: string | null;
  name?: string | null;

}

export declare class TransactionNextAction {
  /**
   * The type of next action required.
   */
  type?: string | null;
  /**
   * The value associated with the next action type.
   */
  value?: string | null;

}

export declare class CouponRedemption {
  /**
   * Coupon Redemption ID
   */
  id?: string | null;
  /**
   * Will always be `coupon`.
   */
  object?: string | null;
  /**
   * The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
   */
  uuid?: string | null;
  /**
   * The Account on which the coupon was applied.
   */
  account?: AccountMini | null;
  /**
   * Subscription ID
   */
  subscriptionId?: string | null;
  coupon?: Coupon | null;
  /**
   * Coupon Redemption state
   */
  state?: string | null;
  remainingDuration?: CouponRedemptionRemainingDuration | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * The amount that was discounted upon the application of the coupon, formatted with the currency.
   */
  discounted?: number | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * The date and time the redemption was removed from the account (un-redeemed).
   */
  removedAt?: Date | null;
  /**
   * The remaining discount budget of a draw_down application mode coupon, formatted with the currency. Null when the coupon does not use the draw_down application mode or its budget resets each billing period.
   */
  remainingDiscount?: number | null;
  /**
   * The end of the current discount period for a draw_down application mode coupon with a time-limited duration. Null when the coupon does not use the draw_down application mode with a time-limited duration.
   */
  discountPeriodEndsAt?: Date | null;

}

export declare class Coupon {
  /**
   * Coupon ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The code the customer enters to redeem the coupon.
   */
  code?: string | null;
  /**
   * The internal name for the coupon.
   */
  name?: string | null;
  /**
   * Indicates if the coupon is redeemable, and if it is not, why.
   */
  state?: string | null;
  /**
   * A maximum number of redemptions for the coupon. The coupon will expire when it hits its maximum redemptions.
   */
  maxRedemptions?: number | null;
  /**
   * Redemptions per account is the number of times a specific account can redeem the coupon. Set redemptions per account to `1` if you want to keep customers from gaming the system and getting more than one discount from the coupon campaign.
   */
  maxRedemptionsPerAccount?: number | null;
  /**
   * When this number reaches `max_redemptions` the coupon will no longer be redeemable.
   */
  uniqueCouponCodesCount?: number | null;
  /**
   * On a bulk coupon, the template from which unique coupon codes are generated.
   */
  uniqueCodeTemplate?: string | null;
  /**
   * Will be populated when the Coupon being returned is a `UniqueCouponCode`.
   */
  uniqueCouponCode?: object | null;
  /**
   * - "single_use" coupons applies to the first invoice only. - "temporal" coupons will apply to invoices for the duration determined by the `temporal_unit` and `temporal_amount` attributes. 
   */
  duration?: string | null;
  /**
   * If `duration` is "temporal" than `temporal_amount` is an integer which is multiplied by `temporal_unit` to define the duration that the coupon will be applied to invoices for. When `temporal_unit` is "billing_period", this is the number of complete billing cycles.
   */
  temporalAmount?: number | null;
  /**
   * If `duration` is "temporal" than `temporal_unit` is multiplied by `temporal_amount` to define the duration that the coupon will be applied to invoices for. Use "billing_period" to apply the coupon for a fixed number of billing cycles. Requires `redemption_resource=subscription`.
   */
  temporalUnit?: string | null;
  /**
   * Description of the unit of time the coupon is for. Used with `free_trial_amount` to determine the duration of time the coupon is for.
   */
  freeTrialUnit?: string | null;
  /**
   * Sets the duration of time the `free_trial_unit` is for.
   */
  freeTrialAmount?: number | null;
  /**
   * The coupon is valid for all plans if true. If false then `plans` will list the applicable plans.
   */
  appliesToAllPlans?: boolean | null;
  /**
   * The coupon is valid for all items if true. If false then `items` will list the applicable items. 
   */
  appliesToAllItems?: boolean | null;
  /**
   * The coupon is valid for one-time, non-plan charges if true.
   */
  appliesToNonPlanCharges?: boolean | null;
  /**
   * A list of plans for which this coupon applies. This will be `null` if `applies_to_all_plans=true`.
   */
  plans?: PlanMini[] | null;
  /**
   * A list of items for which this coupon applies. This will be `null` if `applies_to_all_items=true`. 
   */
  items?: ItemMini[] | null;
  /**
   * Whether the discount is for all eligible charges on the account, or only a specific subscription.
   */
  redemptionResource?: string | null;
  /**
   * Details of the discount a coupon applies. Will contain a `type` property and one of the following properties: `percent`, `fixed`, `trial`. 
   */
  discount?: CouponDiscount | null;
  /**
   * How the discount applies over the life of a redemption.
   */
  discountApplicationMode?: string | null;
  /**
   * Number of discount periods for draw-down application mode with a time-limited duration. Required when discount_application_mode is draw_down and the duration is temporal. Minimum 1, maximum 9999.
   */
  discountPeriods?: number | null;
  /**
   * Whether the coupon is "single_code" or "bulk". Bulk coupons will require a `unique_code_template` and will generate unique codes through the `/generate` endpoint.
   */
  couponType?: string | null;
  /**
   * This description will show up when a customer redeems a coupon on your Hosted Payment Pages, or if you choose to show the description on your own checkout page.
   */
  hostedPageDescription?: string | null;
  /**
   * Description of the coupon on the invoice.
   */
  invoiceDescription?: string | null;
  /**
   * The date and time the coupon will expire and can no longer be redeemed. Time is always 11:59:59, the end-of-day Pacific time. Null for bulk coupons configured with a relative redeem-by interval (see redeem_by_interval_unit and redeem_by_interval_amount).
   */
  redeemBy?: Date | null;
  /**
   * For a bulk coupon with a relative redeem-by, the unit of the interval after which each generated unique code expires. Null unless the coupon uses a relative redeem-by.
   */
  redeemByIntervalUnit?: string | null;
  /**
   * For a bulk coupon with a relative redeem-by, the number of redeem_by_interval_unit intervals after a code's generation that it remains redeemable. Null unless the coupon uses a relative redeem-by.
   */
  redeemByIntervalAmount?: number | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * The date and time the coupon was expired early or reached its `max_redemptions`.
   */
  expiredAt?: Date | null;

}

export declare class PlanMini {
  /**
   * Plan ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique code to identify the plan. This is used in Hosted Payment Page URLs and in the invoice exports.
   */
  code?: string | null;
  /**
   * This name describes your plan and will appear on the Hosted Payment Page and the subscriber's invoice.
   */
  name?: string | null;

}

export declare class ItemMini {
  /**
   * Item ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique code to identify the item.
   */
  code?: string | null;
  /**
   * The current state of the item.
   */
  state?: string | null;
  /**
   * This name describes your item and will appear on the invoice when it's purchased on a one time basis.
   */
  name?: string | null;
  /**
   * Optional, description.
   */
  description?: string | null;

}

export declare class CouponDiscount {
  type?: string | null;
  /**
   * This is only present when `type=percent`.
   */
  percent?: number | null;
  /**
   * This is only present when `type=fixed`.
   */
  currencies?: CouponDiscountPricing[] | null;
  /**
   * This is only present when `type=free_trial`.
   */
  trial?: CouponDiscountTrial | null;

}

export declare class CouponDiscountPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Value of the fixed discount that this coupon applies.
   */
  amount?: number | null;

}

export declare class CouponDiscountTrial {
  /**
   * Temporal unit of the free trial. When `billing_period`, `length` represents the number of billing cycles.
   */
  unit?: string | null;
  /**
   * Trial length measured in the units specified by the sibling `unit` property
   */
  length?: number | null;

}

export declare class CouponRedemptionRemainingDuration {
  /**
   * The coupon's duration type. `temporal` includes an `expires_at` timestamp. `billing_periods` includes a `redemptions_remaining` count of billing cycles. `forever` and `single_use` have no additional fields.
   */
  type?: string | null;
  /**
   * Present when `type` is `temporal`. The datetime after which this redemption will no longer apply.
   */
  expiresAt?: Date | null;
  /**
   * The number of redemption periods remaining for which this coupon will still apply.
   */
  redemptionsRemaining?: number | null;

}

export declare class CreditPayment {
  /**
   * Credit Payment ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
   */
  uuid?: string | null;
  /**
   * The action for which the credit was created.
   */
  action?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * Invoice mini details
   */
  appliedToInvoice?: InvoiceMini | null;
  /**
   * Invoice mini details
   */
  originalInvoice?: InvoiceMini | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Total credit payment amount applied to the charge invoice.
   */
  amount?: number | null;
  /**
   * For credit payments with action `refund`, this is the credit payment that was refunded.
   */
  originalCreditPaymentId?: string | null;
  refundTransaction?: Transaction | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Voided at
   */
  voidedAt?: Date | null;

}

export declare class ExternalInvoice {
  /**
   * System-generated unique identifier for an external invoice ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * Subscription from an external resource such as Apple App Store or Google Play Store.
   */
  externalSubscription?: ExternalSubscription | null;
  /**
   * An identifier which associates the external invoice to a corresponding object in an external platform.
   */
  externalId?: string | null;
  state?: string | null;
  /**
   * Total
   */
  total?: string | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  lineItems?: ExternalCharge[] | null;
  /**
   * When the invoice was created in the external platform.
   */
  purchasedAt?: Date | null;
  /**
   * When the external invoice was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external invoice was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class ExternalSubscription {
  /**
   * System-generated unique identifier for an external subscription ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * External Product Reference details
   */
  externalProductReference?: ExternalProductReferenceMini | null;
  /**
   * Just the important parts.
   */
  externalProduct?: ExternalProductMini | null;
  /**
   * Just the important parts.
   */
  plan?: PlanMini | null;
  /**
   * The phases of the external subscription payment lifecycle.
   */
  externalPaymentPhases?: ExternalPaymentPhase[] | null;
  /**
   * The id of the subscription in the external systems., I.e. Apple App Store or Google Play Store.
   */
  externalId?: string | null;
  /**
   * Universally Unique Identifier created automatically.
   */
  uuid?: string | null;
  /**
   * When a new billing event occurred on the external subscription in conjunction with a recent billing period, reactivation or upgrade/downgrade.
   */
  lastPurchased?: Date | null;
  /**
   * An indication of whether or not the external subscription will auto-renew at the expiration date.
   */
  autoRenew?: boolean | null;
  /**
   * An indication of whether or not the external subscription is in a grace period.
   */
  inGracePeriod?: boolean | null;
  /**
   * Identifier of the app that generated the external subscription.
   */
  appIdentifier?: string | null;
  /**
   * An indication of the quantity of a subscribed item's quantity.
   */
  quantity?: number | null;
  /**
   * External subscriptions can be active, canceled, expired, past_due, voided, revoked, or paused.
   */
  state?: string | null;
  /**
   * When the external subscription was activated in the external platform.
   */
  activatedAt?: Date | null;
  /**
   * When the external subscription was canceled in the external platform.
   */
  canceledAt?: Date | null;
  /**
   * When the external subscription expires in the external platform.
   */
  expiresAt?: Date | null;
  /**
   * When the external subscription trial period started in the external platform.
   */
  trialStartedAt?: Date | null;
  /**
   * When the external subscription trial period ends in the external platform.
   */
  trialEndsAt?: Date | null;
  /**
   * An indication of whether or not the external subscription was purchased in a sandbox environment.
   */
  test?: boolean | null;
  /**
   * An indication of whether or not the external subscription was created by a historical data import.
   */
  imported?: boolean | null;
  /**
   * When the external subscription was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external subscription was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class ExternalProductReferenceMini {
  /**
   * System-generated unique identifier for an external product ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * object
   */
  object?: string | null;
  /**
   * A code which associates the external product to a corresponding object or resource in an external platform like the Apple App Store or Google Play Store.
   */
  referenceCode?: string | null;
  /**
   * Source connection platform.
   */
  externalConnectionType?: string | null;
  /**
   * When the external product was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external product was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class ExternalProductMini {
  /**
   * External product ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The merchant-facing name of the external product.
   */
  name?: string | null;

}

export declare class ExternalPaymentPhase {
  /**
   * System-generated unique identifier for an external payment phase ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Started At
   */
  startedAt?: Date | null;
  /**
   * Ends At
   */
  endsAt?: Date | null;
  /**
   * Starting Billing Period Index
   */
  startingBillingPeriodIndex?: number | null;
  /**
   * Ending Billing Period Index
   */
  endingBillingPeriodIndex?: number | null;
  /**
   * Type of discount offer given, e.g. "FREE_TRIAL"
   */
  offerType?: string | null;
  /**
   * Name of the discount offer given, e.g. "introductory"
   */
  offerName?: string | null;
  /**
   * Number of billing periods
   */
  periodCount?: number | null;
  /**
   * Billing cycle length
   */
  periodLength?: string | null;
  /**
   * Allows up to 9 decimal places
   */
  amount?: string | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * When the external subscription was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external subscription was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class ExternalCharge {
  /**
   * System-generated unique identifier for an external charge ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Unit Amount
   */
  unitAmount?: string | null;
  quantity?: number | null;
  description?: string | null;
  /**
   * External Product Reference details
   */
  externalProductReference?: ExternalProductReferenceMini | null;
  /**
   * When the external charge was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external charge was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class Invoice {
  /**
   * Invoice ID
   */
  id?: string | null;
  /**
   * Invoice UUID
   */
  uuid?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Invoices are either charge, credit, or legacy invoices.
   */
  type?: string | null;
  /**
   * The event that created the invoice.
   */
  origin?: string | null;
  /**
   * Invoice state
   */
  state?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * The `billing_info_id` is the value that represents a specific billing info for an end customer. When `billing_info_id` is used to assign billing info to the subscription, all future billing events for the subscription will bill to the specified billing info. `billing_info_id` can ONLY be used for sites utilizing the Wallet feature.
   */
  billingInfoId?: string | null;
  /**
   * If the invoice is charging or refunding for one or more subscriptions, these are their IDs.
   */
  subscriptionIds?: string[] | null;
  /**
   * On refund invoices, this value will exist and show the invoice ID of the purchase invoice the refund was created from. This field is only populated for sites without the [Only Bill What Changed](https://docs.recurly.com/docs/only-bill-what-changed) feature enabled. Sites with Only Bill What Changed enabled should use the [related_invoices endpoint](https://recurly.com/developers/api/v2021-02-25/index.html#operation/list_related_invoices) to see purchase invoices refunded by this invoice.
   */
  previousInvoiceId?: string | null;
  /**
   * If VAT taxation and the Country Invoice Sequencing feature are enabled, invoices will have country-specific invoice numbers for invoices billed to EU countries (ex: FR1001). Non-EU invoices will continue to use the site-level invoice number sequence.
   */
  number?: string | null;
  /**
   * An automatic invoice means a corresponding transaction is run using the account's billing information at the same time the invoice is created. Manual invoices are created without a corresponding transaction. The merchant must enter a manual payment transaction or have the customer pay the invoice with an automatic method, like credit card, PayPal, Amazon, or ACH bank payment.
   */
  collectionMethod?: string | null;
  /**
   * For manual invoicing, this identifies the PO number associated with the subscription.
   */
  poNumber?: string | null;
  /**
   * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
   */
  netTerms?: number | null;
  /**
   * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
   */
  netTermsType?: string | null;
  address?: InvoiceAddress | null;
  shippingAddress?: ShippingAddress | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Total discounts applied to this invoice.
   */
  discount?: number | null;
  /**
   * The coupon redemptions applied to this invoice.
   */
  couponRedemptions?: CouponRedemptionMini[] | null;
  /**
   * The summation of charges and credits, before discounts and taxes.
   */
  subtotal?: number | null;
  /**
   * The summation of charges and credits, after discounts applied.
   */
  subtotalAfterDiscount?: number | null;
  /**
   * The total tax on this invoice.
   */
  tax?: number | null;
  /**
   * Reference Only Currency Conversion
   */
  referenceOnlyCurrencyConversion?: ReferenceOnlyCurrencyConversion | null;
  /**
   * The final total on this invoice. The summation of invoice charges, discounts, credits, and tax.
   */
  total?: number | null;
  /**
   * The refundable amount on a charge invoice. It will be null for all other invoices.
   */
  refundableAmount?: number | null;
  /**
   * The total amount of successful payments transaction on this invoice.
   */
  paid?: number | null;
  /**
   * The outstanding balance remaining on this invoice.
   */
  balance?: number | null;
  /**
   * Only for merchants using Recurly's In-The-Box taxes.
   */
  taxInfo?: TaxInfo | null;
  /**
   * Will be `true` when the invoice had a successful response from the tax service and `false` when the invoice was not sent to tax service due to a lack of address or enabled jurisdiction or was processed without tax due to a non-blocking error returned from the tax service.
   */
  usedTaxService?: boolean | null;
  /**
   * VAT registration number for the customer on this invoice. This will come from the VAT Number field in the Billing Info or the Account Info depending on your tax settings and the invoice collection method.
   */
  vatNumber?: string | null;
  /**
   * VAT Reverse Charge Notes only appear if you have EU VAT enabled or are using your own Avalara AvaTax account and the customer is in the EU, has a VAT number, and is in a different country than your own. This will default to the VAT Reverse Charge Notes text specified on the Tax Settings page in your Recurly admin, unless custom notes were created with the original subscription.
   */
  vatReverseChargeNotes?: string | null;
  /**
   * This will default to the Terms and Conditions text specified on the Invoice Settings page in your Recurly admin. Specify custom notes to add or override Terms and Conditions.
   */
  termsAndConditions?: string | null;
  /**
   * This will default to the Customer Notes text specified on the Invoice Settings. Specify custom notes to add or override Customer Notes.
   */
  customerNotes?: string | null;
  /**
   * Line Items
   */
  lineItems?: LineItem[] | null;
  /**
   * Identifies if the invoice has more line items than are returned in `line_items`. If `has_more_line_items` is `true`, then a request needs to be made to the `list_invoice_line_items` endpoint.
   */
  hasMoreLineItems?: boolean | null;
  /**
   * Transactions
   */
  transactions?: Transaction[] | null;
  /**
   * Credit payments
   */
  creditPayments?: CreditPayment[] | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Date invoice is due. This is the date the net terms are reached.
   */
  dueAt?: Date | null;
  /**
   * Date invoice was marked paid or failed.
   */
  closedAt?: Date | null;
  /**
   * Unique ID to identify the dunning campaign used when dunning the invoice. For sites without multiple dunning campaigns enabled, this will always be the default dunning campaign.
   */
  dunningCampaignId?: string | null;
  /**
   * Number of times the event was sent.
   */
  dunningEventsSent?: number | null;
  /**
   * Last communication attempt.
   */
  finalDunningEvent?: boolean | null;
  /**
   * Unique ID to identify the business entity assigned to the invoice. Available when the `Multiple Business Entities` feature is enabled.
   */
  businessEntityId?: string | null;
  /**
   * A list of custom fields that were on the account at the time of invoice creation and were marked to be displayed on invoices. Read-only; cannot be set directly on the invoice.
   */
  customFields?: CustomField[] | null;

}

export declare class InvoiceAddress {
  /**
   * Name on account
   */
  nameOnAccount?: string | null;
  /**
   * Company
   */
  company?: string | null;
  /**
   * Phone number
   */
  phone?: string | null;
  /**
   * Street 1
   */
  street1?: string | null;
  /**
   * Street 2
   */
  street2?: string | null;
  /**
   * City
   */
  city?: string | null;
  /**
   * State or province.
   */
  region?: string | null;
  /**
   * Zip or postal code.
   */
  postalCode?: string | null;
  /**
   * Country, 2-letter ISO 3166-1 alpha-2 code.
   */
  country?: string | null;
  /**
   * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
   */
  geoCode?: string | null;
  /**
   * First name
   */
  firstName?: string | null;
  /**
   * Last name
   */
  lastName?: string | null;

}

export declare class CouponRedemptionMini {
  /**
   * Coupon Redemption ID
   */
  id?: string | null;
  /**
   * Will always be `coupon`.
   */
  object?: string | null;
  coupon?: CouponMini | null;
  /**
   * Coupon Redemption state
   */
  state?: string | null;
  remainingDuration?: CouponRedemptionRemainingDuration | null;
  /**
   * The amount that was discounted upon the application of the coupon, formatted with the currency.
   */
  discounted?: number | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * The remaining discount budget of a draw_down application mode coupon, formatted with the currency. Null when the coupon does not use the draw_down application mode or its budget resets each billing period.
   */
  remainingDiscount?: number | null;
  /**
   * The end of the current discount period for a draw_down application mode coupon with a time-limited duration. Null when the coupon does not use the draw_down application mode with a time-limited duration.
   */
  discountPeriodEndsAt?: Date | null;

}

export declare class CouponMini {
  /**
   * Coupon ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The code the customer enters to redeem the coupon.
   */
  code?: string | null;
  /**
   * The internal name for the coupon.
   */
  name?: string | null;
  /**
   * Indicates if the coupon is redeemable, and if it is not, why.
   */
  state?: string | null;
  /**
   * Details of the discount a coupon applies. Will contain a `type` property and one of the following properties: `percent`, `fixed`, `trial`. 
   */
  discount?: CouponDiscount | null;
  /**
   * Whether the coupon is "single_code" or "bulk". Bulk coupons will require a `unique_code_template` and will generate unique codes through the `/generate` endpoint.
   */
  couponType?: string | null;
  /**
   * The date and time the coupon was expired early or reached its `max_redemptions`.
   */
  expiredAt?: Date | null;

}

export declare class ReferenceOnlyCurrencyConversion {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * The subtotal converted to the currency.
   */
  subtotalInCents?: number | null;
  /**
   * The tax converted to the currency.
   */
  taxInCents?: number | null;
  /**
   * The conversion rate to the currency.
   */
  rate?: string | null;
  /**
   * The source of the conversion rate.
   */
  source?: string | null;
  /**
   * The date of the conversion rate.
   */
  date?: string | null;

}

export declare class TaxInfo {
  /**
   * Provides the tax type as "vat" for EU VAT, "usst" for U.S. Sales Tax, or the 2 letter country code for country level tax types like Canada, Australia, New Zealand, Israel, and all non-EU European countries. Not present when Avalara for Communications is enabled.
   */
  type?: string | null;
  /**
   * Provides the tax region applied on an invoice. For U.S. Sales Tax, this will be the 2 letter state code. For EU VAT this will be the 2 letter country code. For all country level tax types, this will display the regional tax, like VAT, GST, or PST. Not present when Avalara for Communications is enabled.
   */
  region?: string | null;
  /**
   * The combined tax rate. Not present when Avalara for Communications is enabled.
   */
  rate?: number | null;
  /**
   * Provides additional tax details for Communications taxes when Avalara for Communications or Vertex Tax Breakdown is enabled or Canadian Sales Tax. Tax details will only be populated for the Invoice response when fetching a single invoice and not for the InvoiceList or LineItemList. Only populated for a single LineItem fetch when Avalara for Communications is enabled.
   */
  taxDetails?: TaxDetail[] | null;

}

export declare class TaxDetail {
  /**
   * Provides the tax type for the region or type of Comminications tax when Avalara for Communications or Vertex is enabled. For Canadian Sales Tax, this will be GST, HST, QST or PST.
   */
  type?: string | null;
  /**
   * Provides the tax region applied on an invoice. For Canadian Sales Tax, this will be either the 2 letter province code or country code. Not present when Avalara for Communications is enabled.
   */
  region?: string | null;
  /**
   * Provides the tax rate for the region.
   */
  rate?: number | null;
  /**
   * The total tax applied for this tax type.
   */
  tax?: number | null;
  /**
   * Provides the name of the Communications tax applied. Present only when Avalara for Communications or Vertex is enabled.
   */
  name?: string | null;
  /**
   * Provides the jurisdiction level for the Communications tax applied. Example values include city, state and federal. Present only when Avalara for Communications or Vertex is enabled.
   */
  level?: string | null;
  /**
   * Whether or not the line item is taxable. Only populated for a single LineItem fetch when Avalara for Communications or Vertex is enabled.
   */
  billable?: boolean | null;

}

export declare class LineItem {
  /**
   * Line item ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
   */
  uuid?: string | null;
  /**
   * Charges are positive line items that debit the account. Credits are negative line items that credit the account.
   */
  type?: string | null;
  /**
   * Unique code to identify an item. Available when the Credit Invoices feature is enabled.
   */
  itemCode?: string | null;
  /**
   * System-generated unique identifier for an item. Available when the Credit Invoices feature is enabled.
   */
  itemId?: string | null;
  /**
   * Optional Stock Keeping Unit assigned to an item. Available when the Credit Invoices feature is enabled.
   */
  externalSku?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * Pending line items are charges or credits on an account that have not been applied to an invoice yet. Invoiced line items will always have an `invoice_id` value.
   */
  state?: string | null;
  /**
   * Category to describe the role of a line item on a legacy invoice: - "charges" refers to charges being billed for on this invoice. - "credits" refers to refund or proration credits. This portion of the invoice can be considered a credit memo. - "applied_credits" refers to previous credits applied to this invoice. See their original_line_item_id to determine where the credit first originated. - "carryforwards" can be ignored. They exist to consume any remaining credit balance. A new credit with the same amount will be created and placed back on the account. 
   */
  legacyCategory?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * The UUID of the account responsible for originating the line item.
   */
  billForAccountId?: string | null;
  /**
   * If the line item is a charge or credit for a subscription, this is its ID.
   */
  subscriptionId?: string | null;
  /**
   * If the line item is a charge or credit for a plan or add-on, this is the plan's ID.
   */
  planId?: string | null;
  /**
   * If the line item is a charge or credit for a plan or add-on, this is the plan's code.
   */
  planCode?: string | null;
  /**
   * If the line item is a charge or credit for an add-on this is its ID.
   */
  addOnId?: string | null;
  /**
   * If the line item is a charge or credit for an add-on, this is its code.
   */
  addOnCode?: string | null;
  /**
   * Once the line item has been invoiced this will be the invoice's ID.
   */
  invoiceId?: string | null;
  /**
   * Once the line item has been invoiced this will be the invoice's number. If VAT taxation and the Country Invoice Sequencing feature are enabled, invoices will have country-specific invoice numbers for invoices billed to EU countries (ex: FR1001). Non-EU invoices will continue to use the site-level invoice number sequence.
   */
  invoiceNumber?: string | null;
  /**
   * Will only have a value if the line item is a credit created from a previous credit, or if the credit was created from a charge refund.
   */
  previousLineItemId?: string | null;
  /**
   * The invoice where the credit originated. Will only have a value if the line item is a credit created from a previous credit, or if the credit was created from a charge refund.
   */
  originalLineItemInvoiceId?: string | null;
  /**
   * A credit created from an original charge will have the value of the charge's origin.
   */
  origin?: string | null;
  /**
   * Internal accounting code to help you reconcile your revenue to the correct ledger. Line items created as part of a subscription invoice will use the plan or add-on's accounting code, otherwise the value will only be present if you define an accounting code when creating the line item.
   */
  accountingCode?: string | null;
  /**
   * For plan-related line items this will be the plan's code, for add-on related line items it will be the add-on's code. For item-related line items it will be the item's `external_sku`.
   */
  productCode?: string | null;
  /**
   * The reason the credit was given when line item is `type=credit`.
   */
  creditReasonCode?: string | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * `(quantity * unit_amount) - discount + tax`
   */
  amount?: number | null;
  /**
   * Description that appears on the invoice. For subscription related items this will be filled in automatically.
   */
  description?: string | null;
  /**
   * This number will be multiplied by the unit amount to compute the subtotal before any discounts or taxes.
   */
  quantity?: number | null;
  /**
   * A floating-point alternative to Quantity. If this value is present, it will be used in place of Quantity for calculations, and Quantity will be the rounded integer value of this number. This field supports up to 9 decimal places. The Decimal Quantity feature must be enabled to utilize this field.
   */
  quantityDecimal?: string | null;
  /**
   * Positive amount for a charge, negative amount for a credit.
   */
  unitAmount?: number | null;
  /**
   * Positive amount for a charge, negative amount for a credit.
   */
  unitAmountDecimal?: string | null;
  /**
   * Determines whether or not tax is included in the unit amount. The Tax Inclusive Pricing feature (separate from the Mixed Tax Pricing feature) must be enabled to utilize this flag.
   */
  taxInclusive?: boolean | null;
  /**
   * `quantity * unit_amount`
   */
  subtotal?: number | null;
  /**
   * The sum of all discounts applied to the line item.
   */
  discount?: number | null;
  /**
   * The breakdown of discounts applied to the line item by coupon redemption.
   */
  discounts?: LineItemDiscount[] | null;
  /**
   * Unique code to identify the ledger account. Each code must start with a letter or number. The following special characters are allowed: `-_.,:` 
   */
  liabilityGlAccountCode?: string | null;
  /**
   * Unique code to identify the ledger account. Each code must start with a letter or number. The following special characters are allowed: `-_.,:` 
   */
  revenueGlAccountCode?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * The tax amount for the line item.
   */
  tax?: number | null;
  /**
   * `true` if the line item is taxable, `false` if it is not.
   */
  taxable?: boolean | null;
  /**
   * `true` exempts tax on charges, `false` applies tax on charges. If not defined, then defaults to the Plan and Site settings. This attribute does not work for credits (negative line items). Credits are always applied post-tax. Pre-tax discounts should use the Coupons feature.
   */
  taxExempt?: boolean | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the line item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraTransactionType?: number | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the line item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraServiceType?: number | null;
  /**
   * Used by Vertex for tax calculations. Possible values are sale, rental, lease.
   */
  vertexTransactionType?: string | null;
  /**
   * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
   */
  taxCode?: string | null;
  /**
   * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
   */
  harmonizedSystemCode?: string | null;
  /**
   * Only for merchants using Recurly's In-The-Box taxes.
   */
  taxInfo?: TaxInfo | null;
  /**
   * The source of the address that will be used as the origin in determining taxes. Available only when the site is on an Elite plan. A value of "origin" refers to the "Business entity tax address". A value of "destination" refers to the "Customer tax address".
   */
  originTaxAddressSource?: string | null;
  /**
   * The source of the address that will be used as the destinaion in determining taxes. Available only when the site is on an Elite plan. A value of "destination" refers to the "Customer tax address". A value of "origin" refers to the "Business entity tax address".
   */
  destinationTaxAddressSource?: string | null;
  /**
   * When a line item has been prorated, this is the rate of the proration. Proration rates were made available for line items created after March 30, 2017. For line items created prior to that date, the proration rate will be `null`, even if the line item was prorated.
   */
  prorationRate?: number | null;
  /**
   * Refund?
   */
  refund?: boolean | null;
  /**
   * For refund charges, the quantity being refunded. For non-refund charges, the total quantity refunded (possibly over multiple refunds).
   */
  refundedQuantity?: number | null;
  /**
   * A floating-point alternative to Refunded Quantity. For refund charges, the quantity being refunded. For non-refund charges, the total quantity refunded (possibly over multiple refunds). The Decimal Quantity feature must be enabled to utilize this field.
   */
  refundedQuantityDecimal?: string | null;
  /**
   * The amount of credit from this line item that was applied to the invoice.
   */
  creditApplied?: number | null;
  shippingAddress?: ShippingAddress | null;
  /**
   * If an end date is present, this is value indicates the beginning of a billing time range. If no end date is present it indicates billing for a specific date.
   */
  startDate?: Date | null;
  /**
   * If this date is provided, it indicates the end of a time range.
   */
  endDate?: Date | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * When the line item was created.
   */
  createdAt?: Date | null;
  /**
   * When the line item was last changed.
   */
  updatedAt?: Date | null;

}

export declare class LineItemDiscount {
  /**
   * Will always be `line_item_discount`.
   */
  object?: string | null;
  /**
   * The ID of the coupon that generated this discount.
   */
  couponId?: string | null;
  /**
   * The ID of the coupon redemption that generated this discount.
   */
  couponRedemptionId?: string | null;
  /**
   * The order in which this discount was applied when multiple coupons were redeemed.
   */
  orderApplied?: number | null;
  /**
   * The amount discounted on this line item by this coupon redemption.
   */
  discountAmount?: number | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;

}

export declare class InvoiceCollection {
  /**
   * Object type
   */
  object?: string | null;
  chargeInvoice?: Invoice | null;
  /**
   * Credit invoices
   */
  creditInvoices?: Invoice[] | null;
  /**
   * Verification transactions (used for free trial payment method validation)
   */
  verificationTransactions?: Transaction[] | null;

}

export declare class AccountNote {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  accountId?: string | null;
  user?: User | null;
  message?: string | null;
  createdAt?: Date | null;

}

export declare class User {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  email?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  timeZone?: string | null;
  createdAt?: Date | null;
  deletedAt?: Date | null;

}

export declare class Subscription {
  /**
   * Subscription ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The UUID is useful for matching data with the CSV exports and building URLs into Recurly's UI.
   */
  uuid?: string | null;
  /**
   * Account mini details
   */
  account?: AccountMini | null;
  /**
   * Just the important parts.
   */
  plan?: PlanMini | null;
  /**
   * State
   */
  state?: string | null;
  /**
   * Subscription shipping details
   */
  shipping?: SubscriptionShipping | null;
  /**
   * Returns subscription level coupon redemptions that are tied to this subscription.
   */
  couponRedemptions?: CouponRedemptionMini[] | null;
  /**
   * Subscription Change
   */
  pendingChange?: SubscriptionChange | null;
  /**
   * Current billing period started at
   */
  currentPeriodStartedAt?: Date | null;
  /**
   * Current billing period ends at
   */
  currentPeriodEndsAt?: Date | null;
  /**
   * The start date of the term when the first billing period starts. The subscription term is the length of time that a customer will be committed to a subscription. A term can span multiple billing periods.
   */
  currentTermStartedAt?: Date | null;
  /**
   * When the term ends. This is calculated by a plan's interval and `total_billing_cycles` in a term. Subscription changes with a `timeframe=renewal` will be applied on this date.
   */
  currentTermEndsAt?: Date | null;
  /**
   * Trial period started at
   */
  trialStartedAt?: Date | null;
  /**
   * Trial period ends at
   */
  trialEndsAt?: Date | null;
  /**
   * The remaining billing cycles in the current term.
   */
  remainingBillingCycles?: number | null;
  /**
   * The number of cycles/billing periods in a term. When `remaining_billing_cycles=0`, if `auto_renew=true` the subscription will renew and a new term will begin, otherwise the subscription will expire.
   */
  totalBillingCycles?: number | null;
  /**
   * If `auto_renew=true`, when a term completes, `total_billing_cycles` takes this value as the length of subsequent terms. Defaults to the plan's `total_billing_cycles`.
   */
  renewalBillingCycles?: number | null;
  /**
   * Whether the subscription renews at the end of its term.
   */
  autoRenew?: boolean | null;
  /**
   * The ramp intervals representing the pricing schedule for the subscription.
   */
  rampIntervals?: SubscriptionRampIntervalResponse[] | null;
  /**
   * Null unless subscription is paused or will pause at the end of the current billing period.
   */
  pausedAt?: Date | null;
  /**
   * Null unless subscription is paused or will pause at the end of the current billing period.
   */
  remainingPauseCycles?: number | null;
  /**
   * The date the subscription billing resumes following a pause. Null unless the subscription is paused or scheduled to be paused.
   */
  resumeAt?: Date | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * Subscription unit price
   */
  unitAmount?: number | null;
  /**
   * Determines whether or not tax is included in the unit amount. The Tax Inclusive Pricing feature (separate from the Mixed Tax Pricing feature) must be enabled to utilize this flag.
   */
  taxInclusive?: boolean | null;
  /**
   * Subscription quantity
   */
  quantity?: number | null;
  /**
   * Add-ons
   */
  addOns?: SubscriptionAddOn[] | null;
  /**
   * Total price of add-ons
   */
  addOnsTotal?: number | null;
  /**
   * Estimated total, before tax.
   */
  subtotal?: number | null;
  /**
   * Only for merchants using Recurly's In-The-Box taxes.
   */
  tax?: number | null;
  /**
   * Only for merchants using Recurly's In-The-Box taxes.
   */
  taxInfo?: TaxInfo | null;
  /**
   * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
   */
  priceSegmentId?: string | null;
  /**
   * Estimated total
   */
  total?: number | null;
  /**
   * Collection method
   */
  collectionMethod?: string | null;
  /**
   * For manual invoicing, this identifies the PO number associated with the subscription.
   */
  poNumber?: string | null;
  /**
   * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
   */
  netTerms?: number | null;
  /**
   * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
   */
  netTermsType?: string | null;
  /**
   * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
   */
  creditApplicationPolicy?: CreditApplicationPolicy | null;
  /**
   * Terms and conditions
   */
  termsAndConditions?: string | null;
  /**
   * Customer notes
   */
  customerNotes?: string | null;
  /**
   * Expiration reason
   */
  expirationReason?: string | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Activated at
   */
  activatedAt?: Date | null;
  /**
   * Canceled at
   */
  canceledAt?: Date | null;
  /**
   * Expires at
   */
  expiresAt?: Date | null;
  /**
   * Recurring subscriptions paid with ACH will have this attribute set. This timestamp is used for alerting customers to reauthorize in 3 years in accordance with NACHA rules. If a subscription becomes inactive or the billing info is no longer a bank account, this timestamp is cleared.
   */
  bankAccountAuthorizedAt?: Date | null;
  /**
   * If present, this subscription's transactions will use the payment gateway with this code.
   */
  gatewayCode?: string | null;
  /**
   * Billing Info ID.
   */
  billingInfoId?: string | null;
  /**
   * The invoice ID of the latest invoice created for an active subscription.
   */
  activeInvoiceId?: string | null;
  /**
   * The ID of the business entity associated with the subscription. This will be `null` if the subscription relies on resolving the business entity during renewal.
   */
  businessEntityId?: string | null;
  /**
   * Whether the subscription was started with a gift certificate.
   */
  startedWithGift?: boolean | null;
  /**
   * When the subscription was converted from a gift card.
   */
  convertedAt?: Date | null;
  /**
   * Action result params to be used in Recurly-JS to complete a payment when using asynchronous payment methods, e.g., Boleto, iDEAL and Sofort.
   */
  actionResult?: object | null;

}

export declare class SubscriptionShipping {
  /**
   * Object type
   */
  object?: string | null;
  address?: ShippingAddress | null;
  method?: ShippingMethodMini | null;
  /**
   * Subscription's shipping cost
   */
  amount?: number | null;

}

export declare class ShippingMethodMini {
  /**
   * Shipping Method ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The internal name used identify the shipping method.
   */
  code?: string | null;
  /**
   * The name of the shipping method displayed to customers.
   */
  name?: string | null;

}

export declare class SubscriptionChange {
  /**
   * The ID of the Subscription Change.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The ID of the subscription that is going to be changed.
   */
  subscriptionId?: string | null;
  /**
   * Just the important parts.
   */
  plan?: PlanMini | null;
  /**
   * These add-ons will be used when the subscription renews.
   */
  addOns?: SubscriptionAddOn[] | null;
  /**
   * Unit amount
   */
  unitAmount?: number | null;
  /**
   * This field is deprecated. Please do not use it.
   */
  taxInclusive?: boolean | null;
  /**
   * Subscription quantity
   */
  quantity?: number | null;
  /**
   * Subscription shipping details
   */
  shipping?: SubscriptionShipping | null;
  /**
   * Activated at
   */
  activateAt?: Date | null;
  /**
   * Returns `true` if the subscription change is activated.
   */
  activated?: boolean | null;
  /**
   * The price segment ID, e.g. `e28zov4fw0v2`.
   */
  priceSegmentId?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * Invoice Collection
   */
  invoiceCollection?: InvoiceCollection | null;
  /**
   * Business entity details
   */
  businessEntity?: BusinessEntityMini | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;
  /**
   * Accept nested attributes for three_d_secure_action_result_token_id
   */
  billingInfo?: SubscriptionChangeBillingInfo | null;
  /**
   * The ramp intervals representing the pricing schedule for the subscription.
   */
  rampIntervals?: SubscriptionRampIntervalResponse[] | null;
  /**
   * If present, this sets the date the subscription's next billing period will start (`current_period_ends_at`). When combined with proration_settings, proration calculation should occur, only supported when timeframe is now.
   */
  nextBillDate?: Date | null;

}

export declare class SubscriptionAddOn {
  /**
   * Subscription Add-on ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Subscription ID
   */
  subscriptionId?: string | null;
  /**
   * Just the important parts.
   */
  addOn?: AddOnMini | null;
  /**
   * Used to determine where the associated add-on data is pulled from. If this value is set to `plan_add_on` or left blank, then add-on data will be pulled from the plan's add-ons. If the associated `plan` has `allow_any_item_on_subscriptions` set to `true` and this field is set to `item`, then the associated add-on data will be pulled from the site's item catalog. 
   */
  addOnSource?: string | null;
  /**
   * Add-on quantity
   */
  quantity?: number | null;
  /**
   * Supports up to 2 decimal places.
   */
  unitAmount?: number | null;
  /**
   * Supports up to 9 decimal places.
   */
  unitAmountDecimal?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * The pricing model for the add-on.  For more information, [click here](https://docs.recurly.com/docs/billing-models#section-quantity-based). See our [Guide](https://recurly.com/developers/guides/item-addon-guide.html) for an overview of how to configure quantity-based pricing models. 
   */
  tierType?: string | null;
  /**
   * The type of calculation to be employed for an add-on.  Cumulative billing will sum all usage records created in the current billing cycle.  Last-in-period billing will apply only the most recent usage record in the billing period.  If no value is specified, cumulative billing will be used.
   */
  usageCalculationType?: string | null;
  /**
   * The time at which usage totals are reset for billing purposes.
   */
  usageTimeframe?: string | null;
  /**
   * If tiers are provided in the request, all existing tiers on the Subscription Add-on will be removed and replaced by the tiers in the request. If add_on.tier_type is tiered or volume and add_on.usage_type is percentage use percentage_tiers instead.  There must be one tier without an `ending_quantity` value which represents the final tier. 
   */
  tiers?: SubscriptionAddOnTier[] | null;
  /**
   * If percentage tiers are provided in the request, all existing percentage tiers on the Subscription Add-on will be removed and replaced by the percentage tiers in the request. Use only if add_on.tier_type is tiered or volume and add_on.usage_type is percentage. There must be one tier without an `ending_amount` value which represents the final tier. This feature is currently in development and requires approval and enablement, please contact support. 
   */
  percentageTiers?: SubscriptionAddOnPercentageTier[] | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0. Required if add_on_type is usage and usage_type is percentage.
   */
  usagePercentage?: number | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;
  /**
   * Expired at
   */
  expiredAt?: Date | null;

}

export declare class AddOnMini {
  /**
   * Add-on ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The unique identifier for the add-on within its plan.
   */
  code?: string | null;
  /**
   * Describes your add-on and will appear in subscribers' invoices.
   */
  name?: string | null;
  /**
   * Whether the add-on type is fixed, or usage-based.
   */
  addOnType?: string | null;
  /**
   * Type of usage, returns usage type if `add_on_type` is `usage`.
   */
  usageType?: string | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0.
   */
  usagePercentage?: number | null;
  /**
   * System-generated unique identifier for an measured unit associated with the add-on.
   */
  measuredUnitId?: string | null;
  /**
   * Item ID
   */
  itemId?: string | null;
  /**
   * Optional, stock keeping unit to link the item to other inventory systems.
   */
  externalSku?: string | null;
  /**
   * Accounting code for invoice line items for this add-on. If no value is provided, it defaults to add-on's code.
   */
  accountingCode?: string | null;

}

export declare class SubscriptionAddOnTier {
  /**
   * Ending quantity for the tier.  This represents a unit amount for unit-priced add ons. Must be left empty if it is the final tier.
   */
  endingQuantity?: number | null;
  /**
   * Allows up to 2 decimal places. Optionally, override the tiers' default unit amount. If add-on's `add_on_type` is `usage` and `usage_type` is `percentage`, cannot be provided.
   */
  unitAmount?: number | null;
  /**
   * Allows up to 9 decimal places.  Optionally, override tiers' default unit amount. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. If add-on's `add_on_type` is `usage` and `usage_type` is `percentage`, cannot be provided. 
   */
  unitAmountDecimal?: string | null;
  /**
   * (deprecated) -- Use the percentage_tiers object instead.
   */
  usagePercentage?: string | null;

}

export declare class SubscriptionAddOnPercentageTier {
  /**
   * Ending amount for the tier. Allows up to 2 decimal places. Must be left empty if it is the final tier.
   */
  endingAmount?: number | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places represented as a string. 
   */
  usagePercentage?: string | null;

}

export declare class BusinessEntityMini {
  /**
   * Business entity ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The entity code of the business entity.
   */
  code?: string | null;
  /**
   * This name describes your business entity and will appear on the invoice.
   */
  name?: string | null;

}

export declare class SubscriptionChangeBillingInfo {
  /**
   * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
   */
  threeDSecureActionResultTokenId?: string | null;

}

export declare class SubscriptionRampIntervalResponse {
  /**
   * Represents the billing cycle where a ramp interval starts.
   */
  startingBillingCycle?: number | null;
  /**
   * Represents how many billing cycles are left in a ramp interval.
   */
  remainingBillingCycles?: number | null;
  /**
   * Date the ramp interval starts
   */
  startingOn?: Date | null;
  /**
   * Date the ramp interval ends
   */
  endingOn?: Date | null;
  /**
   * Represents the price for the ramp interval.
   */
  unitAmount?: number | null;

}

export declare class CreditApplicationPolicy {
  /**
   * Determines which credit invoices are applied to invoices: - `all`: All available credit invoices are applied (default) - `none`: No credit invoices are applied automatically 
   */
  mode?: string | null;
  /**
   * Optional array of credit invoice origin types to allow when mode is `all`. If not specified when mode is `all`, credits from all origins are applied. Only valid when mode is `all`. 
   */
  allowedOrigins?: string[] | null;

}

export declare class UniqueCouponCodeParams {
  /**
   * The number of UniqueCouponCodes that will be generated
   */
  limit?: number | null;
  /**
   * Sort order to list newly generated UniqueCouponCodes (should always be `asc`)
   */
  order?: string | null;
  /**
   * Sort field to list newly generated UniqueCouponCodes (should always be `created_at`)
   */
  sort?: string | null;
  /**
   * The date-time to be included when listing UniqueCouponCodes
   */
  beginTime?: Date | null;

}

export declare class UniqueCouponCodeGenerationResponse {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * An array containing the newly generated unique coupon codes.
   */
  uniqueCouponCodes?: UniqueCouponCode[] | null;

}

export declare class UniqueCouponCode {
  /**
   * Unique Coupon Code ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The code the customer enters to redeem the coupon.
   */
  code?: string | null;
  /**
   * Indicates if the unique coupon code is redeemable or why not.
   */
  state?: string | null;
  /**
   * The Coupon ID of the parent Bulk Coupon
   */
  bulkCouponId?: string | null;
  /**
   * The Coupon code of the parent Bulk Coupon
   */
  bulkCouponCode?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Updated at
   */
  updatedAt?: Date | null;
  /**
   * The date and time the unique coupon code was redeemed.
   */
  redeemedAt?: Date | null;
  /**
   * The date and time the coupon was expired early or reached its `max_redemptions`.
   */
  expiredAt?: Date | null;
  /**
   * Absolute expiry computed and stored at code-generation time. Set only for Window (relative redeem-by) coupons. Null for Anytime coupons and Specific Date coupons — those resolve expiry from the parent coupon's redeem_by at redemption time, not at code-generation time.
   */
  redeemByDate?: Date | null;

}

export declare class CustomFieldDefinition {
  /**
   * Custom field definition ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Related Recurly object type
   */
  relatedType?: string | null;
  /**
   * Used by the API to identify the field or reading and writing. The name can only be used once per Recurly object type.
   */
  name?: string | null;
  /**
   * The access control applied inside Recurly's admin UI: - `api_only` - No one will be able to view or edit this field's data via the admin UI. - `read_only` - Users with the Customers role will be able to view this field's data via the admin UI, but   editing will only be available via the API. - `write` - Users with the Customers role will be able to view and edit this field's data via the admin UI. - `set_only` - Users with the Customers role will be able to set this field's data via the admin console. 
   */
  userAccess?: string | null;
  /**
   * Used to label the field when viewing and editing the field in Recurly's admin UI.
   */
  displayName?: string | null;
  /**
   * Displayed as a tooltip when editing the field in the Recurly admin UI.
   */
  tooltip?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Definitions are initially soft deleted, and once all the values are removed from the accouts or subscriptions, will be hard deleted an no longer visible.
   */
  deletedAt?: Date | null;

}

export declare class GeneralLedgerAccount {
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique code to identify the ledger account. Each code must start with a letter or number. The following special characters are allowed: `-_.,:` 
   */
  code?: string | null;
  /**
   * Optional description.
   */
  description?: string | null;
  accountType?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;

}

export declare class PerformanceObligation {
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  id?: string | null;
  /**
   * Performance Obligation Name
   */
  name?: string | null;
  /**
   * Created At
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;

}

export declare class Item {
  /**
   * Item ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique code to identify the item.
   */
  code?: string | null;
  /**
   * The current state of the item.
   */
  state?: string | null;
  /**
   * This name describes your item and will appear on the invoice when it's purchased on a one time basis.
   */
  name?: string | null;
  /**
   * Optional, description.
   */
  description?: string | null;
  /**
   * Optional, stock keeping unit to link the item to other inventory systems.
   */
  externalSku?: string | null;
  /**
   * Accounting code for invoice line items.
   */
  accountingCode?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  liabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  revenueGlAccountId?: string | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraTransactionType?: number | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraServiceType?: number | null;
  /**
   * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
   */
  taxCode?: string | null;
  /**
   * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
   */
  harmonizedSystemCode?: string | null;
  /**
   * `true` exempts tax on the item, `false` applies tax on the item.
   */
  taxExempt?: boolean | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * Item Pricing
   */
  currencies?: Pricing[] | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class Pricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  unitAmount?: number | null;
  /**
   * This field is deprecated. Please do not use it.
   */
  taxInclusive?: boolean | null;

}

export declare class MeasuredUnit {
  /**
   * Item ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique internal name of the measured unit on your site.
   */
  name?: string | null;
  /**
   * Display name for the measured unit. Can only contain spaces, underscores and must be alphanumeric.
   */
  displayName?: string | null;
  /**
   * The current state of the measured unit.
   */
  state?: string | null;
  /**
   * Optional internal description.
   */
  description?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class ExternalProduct {
  /**
   * System-generated unique identifier for an external product ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Name to identify the external product in Recurly.
   */
  name?: string | null;
  /**
   * Just the important parts.
   */
  plan?: PlanMini | null;
  /**
   * When the external product was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the external product was updated in Recurly.
   */
  updatedAt?: Date | null;
  /**
   * List of external product references of the external product.
   */
  externalProductReferences?: ExternalProductReferenceMini[] | null;

}

export declare class ExternalProductReferenceCollection {
  /**
   * Will always be List.
   */
  object?: string | null;
  /**
   * Indicates there are more results on subsequent pages.
   */
  hasMore?: boolean | null;
  /**
   * Path to subsequent page of results.
   */
  next?: string | null;
  data?: ExternalProductReferenceMini[] | null;

}

export declare class BinaryFile {
  data?: string | null;

}

export declare class Plan {
  /**
   * Plan ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Unique code to identify the plan. This is used in Hosted Payment Page URLs and in the invoice exports.
   */
  code?: string | null;
  /**
   * This name describes your plan and will appear on the Hosted Payment Page and the subscriber's invoice.
   */
  name?: string | null;
  /**
   * The current state of the plan.
   */
  state?: string | null;
  /**
   * A fixed pricing model has the same price for each billing period. A ramp pricing model defines a set of Ramp Intervals, where a subscription changes price on a specified cadence of billing periods. The price change could be an increase or decrease. 
   */
  pricingModel?: string | null;
  /**
   * Present only when `pricing_model` is `'fixed'`.
   */
  currencies?: PlanPricing[] | null;
  /**
   * Ramp Intervals
   */
  rampIntervals?: PlanRampInterval[] | null;
  /**
   * Setup Fees
   */
  setupFees?: PlanSetupPricing[] | null;
  /**
   * Unit for the plan's billing interval.
   */
  intervalUnit?: string | null;
  /**
   * Length of the plan's billing interval in `interval_unit`.
   */
  intervalLength?: number | null;
  /**
   * Optional description, not displayed.
   */
  description?: string | null;
  /**
   * Accounting code for invoice line items for the plan. If no value is provided, it defaults to plan's code.
   */
  accountingCode?: string | null;
  /**
   * Revenue schedule type
   */
  revenueScheduleType?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  liabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  revenueGlAccountId?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * Accounting code for invoice line items for the plan's setup fee. If no value is provided, it defaults to plan's accounting code.
   */
  setupFeeAccountingCode?: string | null;
  /**
   * Setup fee revenue schedule type
   */
  setupFeeRevenueScheduleType?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  setupFeeLiabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  setupFeeRevenueGlAccountId?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  setupFeePerformanceObligationId?: string | null;
  /**
   * Units for the plan's trial period.
   */
  trialUnit?: string | null;
  /**
   * Length of plan's trial period in `trial_units`. `0` means `no trial`.
   */
  trialLength?: number | null;
  /**
   * Allow free trial subscriptions to be created without billing info. Should not be used if billing info is needed for initial invoice due to existing uninvoiced charges or setup fee.
   */
  trialRequiresBillingInfo?: boolean | null;
  /**
   * Automatically terminate subscriptions after a defined number of billing cycles. Number of billing cycles before the plan automatically stops renewing, defaults to `null` for continuous, automatic renewal.
   */
  totalBillingCycles?: number | null;
  /**
   * Subscriptions will automatically inherit this value once they are active. If `auto_renew` is `true`, then a subscription will automatically renew its term at renewal. If `auto_renew` is `false`, then a subscription will expire at the end of its term. `auto_renew` can be overridden on the subscription record itself.
   */
  autoRenew?: boolean | null;
  /**
   * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
   */
  customFields?: CustomField[] | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraTransactionType?: number | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraServiceType?: number | null;
  /**
   * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
   */
  taxCode?: string | null;
  /**
   * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
   */
  harmonizedSystemCode?: string | null;
  /**
   * `true` exempts tax on the plan, `false` applies tax on the plan.
   */
  taxExempt?: boolean | null;
  /**
   * Used by Vertex for tax calculations. Possible values are `sale`, `rental`, `lease`.
   */
  vertexTransactionType?: string | null;
  /**
   * Hosted pages settings
   */
  hostedPages?: PlanHostedPages | null;
  /**
   * Used to determine whether items can be assigned as add-ons to individual subscriptions. If `true`, items can be assigned as add-ons to individual subscription add-ons. If `false`, only plan add-ons can be used. 
   */
  allowAnyItemOnSubscriptions?: boolean | null;
  /**
   * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this plan. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
   */
  dunningCampaignId?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class PlanPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * This field is deprecated, please use top level `setup_fees` instead. Amount of one-time setup fee automatically charged at the beginning of a subscription billing cycle. For subscription plans with a trial, the setup fee will be charged at the time of signup. Setup fees do not increase with the quantity of a subscription plan.
   */
  setupFee?: number | null;
  /**
   * This field should not be sent when the pricing model is `'ramp'`.
   */
  unitAmount?: number | null;
  /**
   * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
   */
  priceSegmentId?: string | null;
  /**
   * This field is deprecated. Please do not use it.
   */
  taxInclusive?: boolean | null;

}

export declare class PlanRampInterval {
  /**
   * Represents the billing cycle where a ramp interval starts.
   */
  startingBillingCycle?: number | null;
  /**
   * Represents the price for the ramp interval.
   */
  currencies?: PlanRampPricing[] | null;

}

export declare class PlanRampPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Represents the price for the Ramp Interval.
   */
  unitAmount?: number | null;
  /**
   * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
   */
  priceSegmentId?: string | null;

}

export declare class PlanSetupPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Amount of one-time setup fee automatically charged at the beginning of a subscription billing cycle. For subscription plans with a trial, the setup fee will be charged at the time of signup. Setup fees do not increase with the quantity of a subscription plan.
   */
  unitAmount?: number | null;

}

export declare class PlanHostedPages {
  /**
   * URL to redirect to after signup on the hosted payment pages.
   */
  successUrl?: string | null;
  /**
   * URL to redirect to on canceled signup on the hosted payment pages.
   */
  cancelUrl?: string | null;
  /**
   * If `true`, the customer will be sent directly to your `success_url` after a successful signup, bypassing Recurly's hosted confirmation page.
   */
  bypassConfirmation?: boolean | null;
  /**
   * Determines if the quantity field is displayed on the hosted pages for the plan.
   */
  displayQuantity?: boolean | null;

}

export declare class AddOn {
  /**
   * Add-on ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Plan ID
   */
  planId?: string | null;
  /**
   * The unique identifier for the add-on within its plan.
   */
  code?: string | null;
  /**
   * Add-ons can be either active or inactive.
   */
  state?: string | null;
  /**
   * Describes your add-on and will appear in subscribers' invoices.
   */
  name?: string | null;
  /**
   * Whether the add-on type is fixed, or usage-based.
   */
  addOnType?: string | null;
  /**
   * Type of usage, returns usage type if `add_on_type` is `usage`.
   */
  usageType?: string | null;
  /**
   * The type of calculation to be employed for an add-on.  Cumulative billing will sum all usage records created in the current billing cycle.  Last-in-period billing will apply only the most recent usage record in the billing period.  If no value is specified, cumulative billing will be used.
   */
  usageCalculationType?: string | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0.
   */
  usagePercentage?: number | null;
  /**
   * System-generated unique identifier for an measured unit associated with the add-on.
   */
  measuredUnitId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  liabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  revenueGlAccountId?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * Accounting code for invoice line items for this add-on. If no value is provided, it defaults to add-on's code.
   */
  accountingCode?: string | null;
  /**
   * When this add-on is invoiced, the line item will use this revenue schedule. If `item_code`/`item_id` is part of the request then `revenue_schedule_type` must be absent in the request as the value will be set from the item.
   */
  revenueScheduleType?: string | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraTransactionType?: number | null;
  /**
   * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
   */
  avalaraServiceType?: number | null;
  /**
   * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes. If `item_code`/`item_id` is part of the request then `tax_code` must be absent.
   */
  taxCode?: string | null;
  /**
   * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
   */
  harmonizedSystemCode?: string | null;
  /**
   * Determines if the quantity field is displayed on the hosted pages for the add-on.
   */
  displayQuantity?: boolean | null;
  /**
   * Default quantity for the hosted pages.
   */
  defaultQuantity?: number | null;
  /**
   * Whether the add-on is optional for the customer to include in their purchase on the hosted payment page. If false, the add-on will be included when a subscription is created through the Recurly UI. However, the add-on will not be included when a subscription is created through the API.
   */
  optional?: boolean | null;
  /**
   * Add-on pricing
   */
  currencies?: AddOnPricing[] | null;
  /**
   * Just the important parts.
   */
  item?: ItemMini | null;
  /**
   * The pricing model for the add-on.  For more information, [click here](https://docs.recurly.com/docs/billing-models#section-quantity-based). See our [Guide](https://recurly.com/developers/guides/item-addon-guide.html) for an overview of how to configure quantity-based pricing models. 
   */
  tierType?: string | null;
  /**
   * The time at which usage totals are reset for billing purposes.
   */
  usageTimeframe?: string | null;
  /**
   * Tiers
   */
  tiers?: Tier[] | null;
  /**
   * This feature is currently in development and requires approval and enablement, please contact support.
   */
  percentageTiers?: PercentageTiersByCurrency[] | null;
  /**
   * Optional, stock keeping unit to link the item to other inventory systems.
   */
  externalSku?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class AddOnPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Allows up to 2 decimal places. Required unless `unit_amount_decimal` is provided.
   */
  unitAmount?: number | null;
  /**
   * Allows up to 9 decimal places. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
   */
  unitAmountDecimal?: string | null;
  /**
   * This field is deprecated. Please do not use it.
   */
  taxInclusive?: boolean | null;

}

export declare class Tier {
  /**
   * Ending quantity for the tier.  This represents a unit amount for unit-priced add ons. Must be left empty if it is the final tier.
   */
  endingQuantity?: number | null;
  /**
   * (deprecated) -- Use the percentage_tiers object instead.
   */
  usagePercentage?: string | null;
  /**
   * Tier pricing
   */
  currencies?: TierPricing[] | null;

}

export declare class TierPricing {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Allows up to 2 decimal places. Required unless `unit_amount_decimal` is provided.
   */
  unitAmount?: number | null;
  /**
   * Allows up to 9 decimal places. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
   */
  unitAmountDecimal?: string | null;

}

export declare class PercentageTiersByCurrency {
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * Tiers
   */
  tiers?: PercentageTier[] | null;

}

export declare class PercentageTier {
  /**
   * Ending amount for the tier. Allows up to 2 decimal places. Must be left empty if it is the final tier.
   */
  endingAmount?: number | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places represented as a string. 
   */
  usagePercentage?: string | null;

}

export declare class PriceSegment {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The price segment ID, e.g. `e28zov4fw0v2`.
   */
  id?: string | null;
  /**
   * The price segment code, e.g. `my-price-segment`.
   */
  code?: string | null;

}

export declare class ShippingMethod {
  /**
   * Shipping Method ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The internal name used identify the shipping method.
   */
  code?: string | null;
  /**
   * The name of the shipping method displayed to customers.
   */
  name?: string | null;
  /**
   * Accounting code for shipping method.
   */
  accountingCode?: string | null;
  /**
   * Used by Avalara, Vertex, and Recurly’s built-in tax feature. The tax code values are specific to each tax system. If you are using Recurly’s built-in taxes the values are:  - `FR` – Common Carrier FOB Destination - `FR022000` – Common Carrier FOB Origin - `FR020400` – Non Common Carrier FOB Destination - `FR020500` – Non Common Carrier FOB Origin - `FR010100` – Delivery by Company Vehicle Before Passage of Title - `FR010200` – Delivery by Company Vehicle After Passage of Title - `NT` – Non-Taxable 
   */
  taxCode?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  liabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  revenueGlAccountId?: string | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * Deleted at
   */
  deletedAt?: Date | null;

}

export declare class Usage {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Custom field for recording the id in your own system associated with the usage, so you can provide auditable usage displays to your customers using a GET on this endpoint.
   */
  merchantTag?: string | null;
  /**
   * The amount of usage. Can be positive, negative, or 0. If the Decimal Quantity feature is enabled, this value will be rounded to nine decimal places.  Otherwise, all digits after the decimal will be stripped. If the usage-based add-on is billed with a percentage, your usage should be a monetary amount formatted in cents (e.g., $5.00 is "500").
   */
  amount?: number | null;
  /**
   * Type of usage, returns usage type if `add_on_type` is `usage`.
   */
  usageType?: string | null;
  /**
   * The pricing model for the add-on.  For more information, [click here](https://docs.recurly.com/docs/billing-models#section-quantity-based). See our [Guide](https://recurly.com/developers/guides/item-addon-guide.html) for an overview of how to configure quantity-based pricing models. 
   */
  tierType?: string | null;
  /**
   * The tiers and prices of the subscription based on the usage_timestamp. If tier_type = flat, tiers = []
   */
  tiers?: SubscriptionAddOnTier[] | null;
  /**
   * The percentage tiers of the subscription based on the usage_timestamp. If tier_type = flat, percentage_tiers = []. This feature is currently in development and requires approval and enablement, please contact support.
   */
  percentageTiers?: SubscriptionAddOnPercentageTier[] | null;
  /**
   * The ID of the measured unit associated with the add-on the usage record is for.
   */
  measuredUnitId?: string | null;
  /**
   * When the usage was recorded in your system.
   */
  recordingTimestamp?: Date | null;
  /**
   * When the usage actually happened. This will define the line item dates this usage is billed under and is important for revenue recognition.
   */
  usageTimestamp?: Date | null;
  /**
   * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0.
   */
  usagePercentage?: number | null;
  /**
   * Unit price
   */
  unitAmount?: number | null;
  /**
   * Unit price that can optionally support a sub-cent value.
   */
  unitAmountDecimal?: string | null;
  /**
   * When the usage record was billed on an invoice.
   */
  billedAt?: Date | null;
  /**
   * When the usage record was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the usage record was billed on an invoice.
   */
  updatedAt?: Date | null;

}

export declare class ExportDates {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * An array of dates that have available exports.
   */
  dates?: string[] | null;

}

export declare class ExportFiles {
  /**
   * Object type
   */
  object?: string | null;
  files?: ExportFile[] | null;

}

export declare class ExportFile {
  /**
   * Name of the export file.
   */
  name?: string | null;
  /**
   * MD5 hash of the export file.
   */
  md5sum?: string | null;
  /**
   * A presigned link to download the export file.
   */
  href?: string | null;

}

export declare class DunningCampaign {
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * Campaign code.
   */
  code?: string | null;
  /**
   * Campaign name.
   */
  name?: string | null;
  /**
   * Campaign description.
   */
  description?: string | null;
  /**
   * Whether or not this is the default campaign for accounts or plans without an assigned dunning campaign.
   */
  defaultCampaign?: boolean | null;
  /**
   * Dunning Cycle settings.
   */
  dunningCycles?: DunningCycle[] | null;
  /**
   * When the current campaign was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the current campaign was updated in Recurly.
   */
  updatedAt?: Date | null;
  /**
   * When the current campaign was deleted in Recurly.
   */
  deletedAt?: Date | null;

}

export declare class DunningCycle {
  /**
   * The type of invoice this cycle applies to.
   */
  type?: string | null;
  /**
   * Whether the dunning settings will be applied to manual trials. Only applies to trial cycles.
   */
  appliesToManualTrial?: boolean | null;
  /**
   * The number of days after a transaction failure before the first dunning email is sent.
   */
  firstCommunicationInterval?: number | null;
  /**
   * Whether or not to send an extra email immediately to customers whose initial payment attempt fails with either a hard decline or invalid billing info.
   */
  sendImmediatelyOnHardDecline?: boolean | null;
  /**
   * Dunning intervals.
   */
  intervals?: DunningInterval[] | null;
  /**
   * Whether the subscription(s) should be cancelled at the end of the dunning cycle.
   */
  expireSubscription?: boolean | null;
  /**
   * Whether the invoice should be failed at the end of the dunning cycle.
   */
  failInvoice?: boolean | null;
  /**
   * The number of days between the first dunning email being sent and the end of the dunning cycle.
   */
  totalDunningDays?: number | null;
  /**
   * The number of days between a transaction failure and the end of the dunning cycle.
   */
  totalRecyclingDays?: number | null;
  /**
   * Current campaign version.
   */
  version?: number | null;
  /**
   * When the current settings were created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the current settings were updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class DunningInterval {
  /**
   * Number of days before sending the next email.
   */
  days?: number | null;
  /**
   * Email template being used.
   */
  emailTemplate?: string | null;
  /**
   * The id of the custom email template assigned to this interval, from `GET /dunning_campaigns/email_templates`. `null` means the system default template for this interval. Accepted on write; round-tripped on read.
   */
  emailTemplateId?: string | null;

}

export declare class DunningCampaignEmailTemplate {
  /**
   * The id to assign under `intervals[].email_template_id`.
   */
  id?: string | null;
  /**
   * Template name.
   */
  name?: string | null;
  /**
   * The root template this custom template replaces, e.g. `payment_declined`, `invoice_past_due`, `post_trial_payment_declined`, `subscription_canceled_nonpayment`.
   */
  type?: string | null;

}

export declare class DunningCampaignsBulkUpdateResponse {
  /**
   * Object type
   */
  object?: string | null;
  /**
   * An array containing all of the `Plan` resources that have been updated.
   */
  plans?: Plan[] | null;

}

export declare class InvoiceTemplate {
  id?: string | null;
  /**
   * Invoice template code.
   */
  code?: string | null;
  /**
   * Invoice template name.
   */
  name?: string | null;
  /**
   * Invoice template description.
   */
  description?: string | null;
  /**
   * When the invoice template was created in Recurly.
   */
  createdAt?: Date | null;
  /**
   * When the invoice template was updated in Recurly.
   */
  updatedAt?: Date | null;

}

export declare class Entitlement {
  /**
   * Entitlement
   */
  object?: string | null;
  customerPermission?: CustomerPermission | null;
  /**
   * Subscription or item that granted the customer permission.
   */
  grantedBy?: GrantedBy[] | null;
  /**
   * Time object was created.
   */
  createdAt?: Date | null;
  /**
   * Time the object was last updated
   */
  updatedAt?: Date | null;

}

export declare class CustomerPermission {
  /**
   * Customer permission ID.
   */
  id?: string | null;
  /**
   * Customer permission code.
   */
  code?: string | null;
  /**
   * Customer permission name.
   */
  name?: string | null;
  /**
   * Description of customer permission.
   */
  description?: string | null;
  /**
   * It will always be "customer_permission".
   */
  object?: string | null;

}

export declare class GrantedBy {
  /**
   * Object Type
   */
  object?: string | null;
  /**
   * The ID of the subscription or external subscription that grants the permission to the account.
   */
  id?: string | null;

}

export declare class BusinessEntity {
  /**
   * Business entity ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The entity code of the business entity.
   */
  code?: string | null;
  /**
   * This name describes your business entity and will appear on the invoice.
   */
  name?: string | null;
  /**
   * Address information for the business entity that will appear on the invoice.
   */
  invoiceDisplayAddress?: Address | null;
  /**
   * Address information for the business entity that will be used for calculating taxes.
   */
  taxAddress?: Address | null;
  /**
   * The source of the address that will be used as the origin in determining taxes. Available only when the site is on an Elite plan. A value of "origin" refers to the "Business entity tax address". A value of "destination" refers to the "Customer tax address".
   */
  originTaxAddressSource?: string | null;
  /**
   * The source of the address that will be used as the destinaion in determining taxes. Available only when the site is on an Elite plan. A value of "destination" refers to the "Customer tax address". A value of "origin" refers to the "Business entity tax address".
   */
  destinationTaxAddressSource?: string | null;
  /**
   * VAT number for the customer used on the invoice.
   */
  defaultVatNumber?: string | null;
  /**
   * Registration number for the customer used on the invoice.
   */
  defaultRegistrationNumber?: string | null;
  /**
   * List of countries for which the business entity will be used.
   */
  subscriberLocationCountries?: string[] | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  defaultLiabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  defaultRevenueGlAccountId?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;

}

export declare class GiftCard {
  /**
   * Gift card ID
   */
  id?: string | null;
  /**
   * Object type
   */
  object?: string | null;
  /**
   * The ID of the account that purchased the gift card.
   */
  gifterAccountId?: string | null;
  /**
   * The ID of the account that redeemed the gift card redemption code.  Does not have a value until gift card is redeemed.
   */
  recipientAccountId?: string | null;
  /**
   * The ID of the invoice for the gift card purchase made by the gifter.
   */
  purchaseInvoiceId?: string | null;
  /**
   * The ID of the invoice for the gift card redemption made by the recipient.  Does not have a value until gift card is redeemed.
   */
  redemptionInvoiceId?: string | null;
  /**
   * The unique redemption code for the gift card, generated by Recurly. Will be 16 characters, alphanumeric, displayed uppercase, but accepted in any case at redemption. Used by the recipient account to create a credit in the amount of the `unit_amount` on their account.
   */
  redemptionCode?: string | null;
  /**
   * The remaining credit on the recipient account associated with this gift card. Only has a value once the gift card has been redeemed. Can be used to create gift card balance displays for your customers.
   */
  balance?: number | null;
  /**
   * The product code or SKU of the gift card product.
   */
  productCode?: string | null;
  /**
   * The amount of the gift card, which is the amount of the charge to the gifter account and the amount of credit that is applied to the recipient account upon successful redemption.
   */
  unitAmount?: number | null;
  /**
   * 3-letter ISO 4217 currency code.
   */
  currency?: string | null;
  /**
   * The delivery details for the gift card.
   */
  delivery?: GiftCardDelivery | null;
  /**
   * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  performanceObligationId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  liabilityGlAccountId?: string | null;
  /**
   * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
   */
  revenueGlAccountId?: string | null;
  /**
   * Created at
   */
  createdAt?: Date | null;
  /**
   * Last updated at
   */
  updatedAt?: Date | null;
  /**
   * When the gift card was sent to the recipient by Recurly via email, if method was email and the "Gift Card Delivery" email template was enabled. This will be empty for post delivery or email delivery where the email template was disabled.
   */
  deliveredAt?: Date | null;
  /**
   * When the gift card was redeemed by the recipient.
   */
  redeemedAt?: Date | null;
  /**
   * When the gift card was canceled.
   */
  canceledAt?: Date | null;

}

export declare class GiftCardDelivery {
  /**
   * Whether the delivery method is email or postal service.
   */
  method?: string | null;
  /**
   * The email address of the recipient.
   */
  emailAddress?: string | null;
  /**
   * When the gift card should be delivered to the recipient. If null, the gift card will be delivered immediately. If a datetime is provided, the delivery will be in an hourly window, rounding down. For example, 6:23 pm will be in the 6:00 pm hourly batch.
   */
  deliverAt?: Date | null;
  /**
   * The first name of the recipient.
   */
  firstName?: string | null;
  /**
   * The last name of the recipient.
   */
  lastName?: string | null;
  /**
   * Address information for the recipient.
   */
  recipientAddress?: Address | null;
  /**
   * The name of the gifter for the purpose of a message displayed to the recipient.
   */
  gifterName?: string | null;
  /**
   * The personal message from the gifter to the recipient.
   */
  personalMessage?: string | null;

}



export interface Empty {
}

export declare class Pager<T> {
  count(): Promise<number>;
  first(): Promise<T>;
  each(): AsyncIterable<T>;
  eachPage(): AsyncIterable<T[]>;
}


export interface AccountCreate {
  /**
    * The unique identifier of the account. This cannot be changed once the account is created.
    */
  code?: string | null;
  acquisition?: AccountAcquisitionUpdate | null;
  /**
    * External Accounts
    */
  externalAccounts?: ExternalAccountCreate[] | null;
  shippingAddresses?: ShippingAddressCreate[] | null;
  /**
    * A secondary value for the account.
    */
  username?: string | null;
  /**
    * The email address used for communicating with this customer. The customer will also use this email address to log into your hosted account management pages. This value does not need to be unique.
    */
  email?: string | null;
  /**
    * Used to determine the language and locale of emails sent on behalf of the merchant to the customer. The list of locales is restricted to those the merchant has enabled on the site.
    */
  preferredLocale?: string | null;
  /**
    * Used to determine the time zone of emails sent on behalf of the merchant to the customer. Must be a [supported IANA time zone name](https://docs.recurly.com/docs/email-time-zones-and-time-stamps#supported-api-iana-time-zone-names)
    */
  preferredTimeZone?: string | null;
  /**
    * Additional email address that should receive account correspondence. These should be separated only by commas. These CC emails will receive all emails that the `email` field also receives.
    */
  ccEmails?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  /**
    * The VAT number of the account (to avoid having the VAT applied). This is only used for manually collected invoices.
    */
  vatNumber?: string | null;
  /**
    * The tax status of the account. `true` exempts tax on the account, `false` applies tax on the account.
    */
  taxExempt?: boolean | null;
  /**
    * The tax exemption certificate number for the account. If the merchant has an integration for the Vertex tax provider, this optional value will be sent in any tax calculation requests for the account.
    */
  exemptionCertificate?: string | null;
  /**
    * Unique ID to identify the business entity assigned to the account. Available when the `Multiple Business Entities` feature is enabled.
    */
  overrideBusinessEntityId?: string | null;
  /**
    * The account code of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountCode?: string | null;
  /**
    * The UUID of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountId?: string | null;
  /**
    * An enumerable describing the billing behavior of the account, specifically whether the account is self-paying or will rely on the parent account to pay.
    */
  billTo?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;
  /**
    * Unique ID to identify an invoice template.  Available when the site is on a Pro or Elite plan.  Used to specify which invoice template, if any, should be used to generate invoices for the account.
    */
  invoiceTemplateId?: string | null;
  address?: Address | null;
  billingInfo?: BillingInfoCreate | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * The Avalara AvaTax value that can be passed to identify the customer type for tax purposes. The range of values can be A - R (more info at Avalara). Value is case-sensitive.
    */
  entityUseCode?: string | null;
  /**
    * The preferred billing date for the account. This date will be used as the billing date for when activating new subscriptions on the account.
    */
  billDate?: Date | null;

}

export interface AccountAcquisitionUpdate {
  /**
    * Account balance
    */
  cost?: AccountAcquisitionCost | null;
  /**
    * The channel through which the account was acquired.
    */
  channel?: string | null;
  /**
    * An arbitrary subchannel string representing a distinction/subcategory within a broader channel.
    */
  subchannel?: string | null;
  /**
    * An arbitrary identifier for the marketing campaign that led to the acquisition of this account.
    */
  campaign?: string | null;
  /**
    * Date the account was first created if different than the account.created_at. ie Importing accounts.
    */
  acquiredAt?: Date | null;

}

export interface AccountAcquisitionCost {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * The amount of the corresponding currency used to acquire the account.
    */
  amount?: number | null;

}

export interface ExternalAccountCreate {
  /**
    * Represents the account code for the external account.
    */
  externalAccountCode?: string | null;
  /**
    * Represents the connection type. One of the connection types of your enabled App Connectors
    */
  externalConnectionType?: string | null;

}

export interface ShippingAddressCreate {
  nickname?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  email?: string | null;
  vatNumber?: string | null;
  phone?: string | null;
  street1?: string | null;
  street2?: string | null;
  city?: string | null;
  /**
    * State or province.
    */
  region?: string | null;
  /**
    * Zip or postal code.
    */
  postalCode?: string | null;
  /**
    * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
    */
  geoCode?: string | null;
  /**
    * Country, 2-letter ISO 3166-1 alpha-2 code.
    */
  country?: string | null;

}

export interface Address {
  /**
    * Phone number
    */
  phone?: string | null;
  /**
    * Street 1
    */
  street1?: string | null;
  /**
    * Street 2
    */
  street2?: string | null;
  /**
    * City
    */
  city?: string | null;
  /**
    * State or province.
    */
  region?: string | null;
  /**
    * Zip or postal code.
    */
  postalCode?: string | null;
  /**
    * Country, 2-letter ISO 3166-1 alpha-2 code.
    */
  country?: string | null;
  /**
    * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
    */
  geoCode?: string | null;

}

export interface BillingInfoCreate {
  /**
    * A token [generated by Recurly.js](https://recurly.com/developers/reference/recurly-js/#getting-a-token).
    */
  tokenId?: string | null;
  /**
    * First name
    */
  firstName?: string | null;
  /**
    * Last name
    */
  lastName?: string | null;
  /**
    * Company name
    */
  company?: string | null;
  address?: Address | null;
  /**
    * Credit card number, spaces and dashes are accepted.
    */
  number?: string | null;
  /**
    * Expiration month
    */
  month?: string | null;
  /**
    * Expiration year
    */
  year?: string | null;
  /**
    * *STRONGLY RECOMMENDED*
    */
  cvv?: string | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * VAT number
    */
  vatNumber?: string | null;
  /**
    * *STRONGLY RECOMMENDED* Customer's IP address when updating their billing information.
    */
  ipAddress?: string | null;
  /**
    * A token used in place of a credit card in order to perform transactions. Must be used in conjunction with `gateway_code`.
    */
  gatewayToken?: string | null;
  /**
    * An identifier for a specific payment gateway.
    */
  gatewayCode?: string | null;
  /**
    * Identifies a backup gateway. Applies only when `gateway_code` is provided and that gateway is in failover. Providing this code overrides gateway exclusion configurations and restricts the backup to this gateway.
    */
  backupGatewayCode?: string | null;
  /**
    * Array of Payment Gateway References, each a reference to a third-party gateway object of varying types.
    */
  paymentGatewayReferences?: PaymentGatewayReferences[] | null;
  /**
    * Additional attributes to send to the gateway.
    */
  gatewayAttributes?: GatewayAttributes | null;
  /**
    * Only supported on Amazon V1. For Amazon V2, use token_id with Recurly.js.
    */
  amazonBillingAgreementId?: string | null;
  /**
    * PayPal billing agreement ID
    */
  paypalBillingAgreementId?: string | null;
  /**
    * Roku's CIB if billing through Roku
    */
  rokuBillingAgreementId?: string | null;
  /**
    * Fraud Session ID
    */
  fraudSessionId?: string | null;
  /**
    * The Adyen Risk Profile Reference ID is used to identify the risk profile for the payment method.
    */
  adyenRiskProfileReferenceId?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
    */
  threeDSecureActionResultTokenId?: string | null;
  /**
    * The International Bank Account Number, up to 34 alphanumeric characters comprising a country code; two check digits; and a number that includes the domestic bank account number, branch identifier, and potential routing information
    */
  iban?: string | null;
  /**
    * The name associated with the bank account (ACH, SEPA, Bacs only)
    */
  nameOnAccount?: string | null;
  /**
    * The bank account number. (ACH, Bacs only)
    */
  accountNumber?: string | null;
  /**
    * The bank's rounting number. (ACH only)
    */
  routingNumber?: string | null;
  /**
    * Bank identifier code for UK based banks. Required for Bacs based billing infos. (Bacs only)
    */
  sortCode?: string | null;
  /**
    * The payment method type for a non-credit card based billing info. `bacs`, `becs`, `pix-automatico`, `mercadopago`, `upi-autopay` are the only accepted values.
    */
  type?: string | null;
  /**
    * The bank account type. (ACH only)
    */
  accountType?: string | null;
  /**
    * Tax identifier is required if adding a billing info that is a consumer card in Brazil or in Argentina. This would be the customer's CPF/CNPJ (Brazil) and CUIT (Argentina). CPF, CNPJ and CUIT are tax identifiers for all residents who pay taxes in Brazil and Argentina respectively.
    */
  taxIdentifier?: string | null;
  /**
    * This field and a value of `cpf`, `cnpj` or `cuit` are required if adding a billing info that is an elo or hipercard type in Brazil or in Argentina.
    */
  taxIdentifierType?: string | null;
  /**
    * The `primary_payment_method` field is used to designate the primary billing info on the account. The first billing info created on an account will always become primary. Adding additional billing infos provides the flexibility to mark another billing info as primary, or adding additional non-primary billing infos. This can be accomplished by passing the `primary_payment_method` with a value of `true`. When adding billing infos via the billing_info and /accounts endpoints, this value is not permitted, and will return an error if provided.
    */
  primaryPaymentMethod?: boolean | null;
  /**
    * The `backup_payment_method` field is used to designate a billing info as a backup on the account that will be tried if the initial billing info used for an invoice is declined. All payment methods, including the billing info marked `primary_payment_method` can be set as a backup. An account can have a maximum of 1 backup, if a user sets a different payment method as a backup, the existing backup will no longer be marked as such.
    */
  backupPaymentMethod?: boolean | null;
  /**
    * Use for Adyen HPP billing info. This should only be used as part of a pending purchase request, when the billing info is nested inside an account object.
    */
  externalHppType?: string | null;
  /**
    * Use for Online Banking billing info. This should only be used as part of a pending purchase request, when the billing info is nested inside an account object.
    */
  onlineBankingPaymentType?: string | null;
  cardType?: string | null;
  /**
    * Represents the card network preference associated with the billing info for dual badged cards. Must be a supported card network.
    */
  cardNetworkPreference?: string | null;
  /**
    * Specifies a URL to which a consumer will be redirected upon completion of a redirect payment flow. Only redirect payment flows operating through Adyen Components will utilize this return URL.
    */
  returnUrl?: string | null;
  /**
    * UPI Autopay authentication method. Specifies how the customer authorizes the enrollment mandate. Defaults to 'vpa' if omitted.
    */
  authenticationMethod?: string | null;
  /**
    * Whether to store this billing info onto its associated account. Defaults to `true`.
    */
  storeBillingInfo?: boolean | null;

}

export interface PaymentGatewayReferences {
  /**
    * Reference value used when the external token was created. If a Stripe gateway or Ebanx gateway is used, this value will need to be accompanied by its reference_type.
    */
  token?: string | null;
  /**
    * The type of reference token. The value can be omitted for gateways that only support one type of token.
    */
  referenceType?: string | null;

}

export interface GatewayAttributes {
  /**
    * Used by Adyen and Braintree gateways. For Adyen the Shopper Reference value used when the external token was created. Must be used in conjunction with gateway_token and gateway_code. For Braintree the PayPal PayerID is populated in the response.
    */
  accountReference?: string | null;

}

export interface CustomField {
  /**
    * Fields must be created in the UI before values can be assigned to them.
    */
  name?: string | null;
  /**
    * Any values that resemble a credit card number or security code (CVV/CVC) will be rejected.
    */
  value?: string | null;
  /**
    * The type of record this custom field was automatically copied from. Only present when the field was copied from another record.
    */
  sourceRecordType?: string | null;
  /**
    * The UUID of the record this custom field was automatically copied from. Only present when the field was copied from another record.
    */
  sourceRecordId?: string | null;

}

export interface AccountUpdate {
  /**
    * A secondary value for the account.
    */
  username?: string | null;
  /**
    * The email address used for communicating with this customer. The customer will also use this email address to log into your hosted account management pages. This value does not need to be unique.
    */
  email?: string | null;
  /**
    * Used to determine the language and locale of emails sent on behalf of the merchant to the customer. The list of locales is restricted to those the merchant has enabled on the site.
    */
  preferredLocale?: string | null;
  /**
    * Used to determine the time zone of emails sent on behalf of the merchant to the customer. Must be a [supported IANA time zone name](https://docs.recurly.com/docs/email-time-zones-and-time-stamps#supported-api-iana-time-zone-names)
    */
  preferredTimeZone?: string | null;
  /**
    * Additional email address that should receive account correspondence. These should be separated only by commas. These CC emails will receive all emails that the `email` field also receives.
    */
  ccEmails?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  /**
    * The VAT number of the account (to avoid having the VAT applied). This is only used for manually collected invoices.
    */
  vatNumber?: string | null;
  /**
    * The tax status of the account. `true` exempts tax on the account, `false` applies tax on the account.
    */
  taxExempt?: boolean | null;
  /**
    * The tax exemption certificate number for the account. If the merchant has an integration for the Vertex tax provider, this optional value will be sent in any tax calculation requests for the account.
    */
  exemptionCertificate?: string | null;
  /**
    * Unique ID to identify the business entity assigned to the account. Available when the `Multiple Business Entities` feature is enabled.
    */
  overrideBusinessEntityId?: string | null;
  /**
    * The account code of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountCode?: string | null;
  /**
    * The UUID of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountId?: string | null;
  /**
    * An enumerable describing the billing behavior of the account, specifically whether the account is self-paying or will rely on the parent account to pay.
    */
  billTo?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;
  /**
    * Unique ID to identify an invoice template.  Available when the site is on a Pro or Elite plan.  Used to specify which invoice template, if any, should be used to generate invoices for the account.
    */
  invoiceTemplateId?: string | null;
  address?: Address | null;
  billingInfo?: BillingInfoCreate | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * The Avalara AvaTax value that can be passed to identify the customer type for tax purposes. The range of values can be A - R (more info at Avalara). Value is case-sensitive.
    */
  entityUseCode?: string | null;
  /**
    * The preferred billing date for the account. This date will be used as the billing date for when activating new subscriptions on the account.
    */
  billDate?: Date | null;

}

export interface BillingInfoVerify {
  /**
    * An identifier for a specific payment gateway.
    */
  gatewayCode?: string | null;
  /**
    * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
    */
  threeDSecureActionResultTokenId?: string | null;

}

export interface BillingInfoVerifyCVV {
  /**
    * Unique security code for a credit card.
    */
  verificationValue?: string | null;
  /**
    * An identifier for a specific payment gateway.
    */
  gatewayCode?: string | null;
  /**
    * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
    */
  threeDSecureActionResultTokenId?: string | null;
  /**
    * A token [generated by Recurly.js](https://recurly.com/developers/reference/recurly-js/#getting-a-token).
    */
  tokenId?: string | null;

}

export interface CouponRedemptionCreate {
  /**
    * Coupon ID
    */
  couponId?: string | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Subscription ID
    */
  subscriptionId?: string | null;

}

export interface ExternalAccountUpdate {
  /**
    * Represents the account code for the external account.
    */
  externalAccountCode?: string | null;
  /**
    * Represents the connection type. One of the connection types of your enabled App Connectors
    */
  externalConnectionType?: string | null;

}

export interface InvoiceCreate {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * The `business_entity_id` is the value that represents a specific business entity for an end customer which will be assigned to the invoice. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityId?: string | null;
  /**
    * The `business_entity_code` is the value that represents a specific business entity for an end customer which will be assigned to the invoice. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityCode?: string | null;
  /**
    * An automatic invoice means a corresponding transaction is run using the account's billing information at the same time the invoice is created. Manual invoices are created without a corresponding transaction. The merchant must enter a manual payment transaction or have the customer pay the invoice with an automatic method, like credit card, PayPal, Amazon, or ACH bank payment.
    */
  collectionMethod?: string | null;
  /**
    * This will default to the Customer Notes text specified on the Invoice Settings for charge invoices. Specify custom notes to add or override Customer Notes on charge invoices.
    */
  chargeCustomerNotes?: string | null;
  /**
    * This will default to the Customer Notes text specified on the Invoice Settings for credit invoices. Specify customer notes to add or override Customer Notes on credit invoices.
    */
  creditCustomerNotes?: string | null;
  /**
    * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
    */
  netTerms?: number | null;
  /**
    * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
    */
  netTermsType?: string | null;
  /**
    * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
    */
  creditApplicationPolicy?: CreditApplicationPolicy | null;
  /**
    * For manual invoicing, this identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * This will default to the Terms and Conditions text specified on the Invoice Settings page in your Recurly admin. Specify custom notes to add or override Terms and Conditions.
    */
  termsAndConditions?: string | null;
  /**
    * VAT Reverse Charge Notes only appear if you have EU VAT enabled or are using your own Avalara AvaTax account and the customer is in the EU, has a VAT number, and is in a different country than your own. This will default to the VAT Reverse Charge Notes text specified on the Tax Settings page in your Recurly admin, unless custom notes were created with the original subscription.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * Used by Vertex for tax calculations. Possible values are sale, rental, lease.
    */
  vertexTransactionType?: string | null;
  /**
    * Optionally overrides the suffix component of the composed transaction descriptor. If omitted, the suffix is derived from the subscription's plan name or the invoice description, with a Trial prefix on Visa trial conversions. Subject to gateway availability and payment method support.
    */
  transactionDescriptorSuffix?: string | null;

}

export interface CreditApplicationPolicy {
  /**
    * Determines which credit invoices are applied to invoices: - `all`: All available credit invoices are applied (default) - `none`: No credit invoices are applied automatically 
    */
  mode?: string | null;
  /**
    * Optional array of credit invoice origin types to allow when mode is `all`. If not specified when mode is `all`, credits from all origins are applied. Only valid when mode is `all`. 
    */
  allowedOrigins?: string[] | null;

}

export interface LineItemCreate {
  /**
    * 3-letter ISO 4217 currency code. If `item_code`/`item_id` is part of the request then `currency` is optional, if the site has a single default currency. `currency` is required if `item_code`/`item_id` is present, and there are multiple currencies defined on the site. If `item_code`/`item_id` is not present `currency` is required.
    */
  currency?: string | null;
  /**
    * A positive or negative amount with `type=charge` will result in a positive `unit_amount`. A positive or negative amount with `type=credit` will result in a negative `unit_amount`. If `item_code`/`item_id` is present, `unit_amount` can be passed in, to override the `Item`'s `unit_amount`. If `item_code`/`item_id` is not present then `unit_amount` is required. 
    */
  unitAmount?: number | null;
  /**
    * Determines whether or not tax is included in the unit amount. The Tax Inclusive Pricing feature (separate from the Mixed Tax Pricing feature) must be enabled to use this flag.
    */
  taxInclusive?: boolean | null;
  /**
    * This number will be multiplied by the unit amount to compute the subtotal before any discounts or taxes.
    */
  quantity?: number | null;
  /**
    * Description that appears on the invoice. If `item_code`/`item_id` is part of the request then `description` must be absent.
    */
  description?: string | null;
  /**
    * Unique code to identify an item. Available when the Credit Invoices feature is enabled.
    */
  itemCode?: string | null;
  /**
    * System-generated unique identifier for an item. Available when the Credit Invoices feature is enabled.
    */
  itemId?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * Line item type. If `item_code`/`item_id` is present then `type` should not be present. If `item_code`/`item_id` is not present then `type` is required.
    */
  type?: string | null;
  /**
    * The reason the credit was given when line item is `type=credit`. When the Credit Invoices feature is enabled, the value can be set and will default to `general`. When the Credit Invoices feature is not enabled, the value will always be `null`.
    */
  creditReasonCode?: string | null;
  /**
    * Accounting Code for the `LineItem`. If `item_code`/`item_id` is part of the request then `accounting_code` must be absent.
    */
  accountingCode?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * `true` exempts tax on charges, `false` applies tax on charges. If not defined, then defaults to the Plan and Site settings. This attribute does not work for credits (negative line items). Credits are always applied post-tax. Pre-tax discounts should use the Coupons feature.
    */
  taxExempt?: boolean | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the line item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `LineItem`, then the `avalara_transaction_type` must be absent.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the line item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `LineItem`, then the `avalara_service_type` must be absent.
    */
  avalaraServiceType?: number | null;
  /**
    * Used by Vertex for tax calculations. Possible values are sale, rental, lease.
    */
  vertexTransactionType?: string | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals. If `item_code`/`item_id` is part of the request then `harmonized_system_code` must be absent.
    */
  harmonizedSystemCode?: string | null;
  /**
    * Optional field to track a product code or SKU for the line item. This can be used to later reporting on product purchases. For Vertex tax calculations, this field will be used as the Vertex `product` field. If `item_code`/`item_id` is part of the request then `product_code` must be absent.
    */
  productCode?: string | null;
  /**
    * Origin `external_gift_card` is allowed if the Gift Cards feature is enabled on your site, `type` is `credit` and `tax_exempt` is `true` if you are using taxes. Set this value in order to track gift card credits from external gift cards (like InComm). It also skips billing information requirements.  Origin `prepayment` is only allowed if `type` is `charge` and `tax_exempt` is left blank or set to true.  This origin creates a charge and opposite credit on the account to be used for future invoices.
    */
  origin?: string | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * If an end date is present, this is value indicates the beginning of a billing time range. If no end date is present it indicates billing for a specific date. Defaults to the current date-time.
    */
  startDate?: Date | null;
  /**
    * If this date is provided, it indicates the end of a time range.
    */
  endDate?: Date | null;
  /**
    * The source of the address that will be used as the origin in determining taxes. Available only when the site is on an Elite plan. A value of "origin" refers to the "Business entity tax address". A value of "destination" refers to the "Customer tax address".
    */
  originTaxAddressSource?: string | null;
  /**
    * The source of the address that will be used as the destinaion in determining taxes. Available only when the site is on an Elite plan. A value of "destination" refers to the "Customer tax address". A value of "origin" refers to the "Business entity tax address".
    */
  destinationTaxAddressSource?: string | null;

}

export interface AccountNoteCreate {
  /**
    * The content of the account note.
    */
  message?: string | null;

}

export interface ShippingAddressUpdate {
  /**
    * Shipping Address ID
    */
  id?: string | null;
  nickname?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  email?: string | null;
  vatNumber?: string | null;
  phone?: string | null;
  street1?: string | null;
  street2?: string | null;
  city?: string | null;
  /**
    * State or province.
    */
  region?: string | null;
  /**
    * Zip or postal code.
    */
  postalCode?: string | null;
  /**
    * Country, 2-letter ISO 3166-1 alpha-2 code.
    */
  country?: string | null;
  /**
    * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
    */
  geoCode?: string | null;

}

export interface CouponCreate {
  /**
    * The internal name for the coupon.
    */
  name?: string | null;
  /**
    * A maximum number of redemptions for the coupon. The coupon will expire when it hits its maximum redemptions.
    */
  maxRedemptions?: number | null;
  /**
    * Redemptions per account is the number of times a specific account can redeem the coupon. Set redemptions per account to `1` if you want to keep customers from gaming the system and getting more than one discount from the coupon campaign.
    */
  maxRedemptionsPerAccount?: number | null;
  /**
    * This description will show up when a customer redeems a coupon on your Hosted Payment Pages, or if you choose to show the description on your own checkout page.
    */
  hostedDescription?: string | null;
  /**
    * Description of the coupon on the invoice.
    */
  invoiceDescription?: string | null;
  /**
    * The date and time the coupon will expire and can no longer be redeemed. Time is always 11:59:59, the end-of-day Pacific time. Mutually exclusive with redeem_by_interval_unit/redeem_by_interval_amount.
    */
  redeemByDate?: string | null;
  /**
    * Unit of the relative redemption window. Must be paired with redeem_by_interval_amount. Mutually exclusive with redeem_by_date. Bulk coupons only.
    */
  redeemByIntervalUnit?: string | null;
  /**
    * Quantity of redeem_by_interval_unit. Must be paired with redeem_by_interval_unit.
    */
  redeemByIntervalAmount?: number | null;
  /**
    * The code the customer enters to redeem the coupon.
    */
  code?: string | null;
  /**
    * The type of discount provided by the coupon (how the amount discounted is calculated)
    */
  discountType?: string | null;
  /**
    * The percent of the price discounted by the coupon.  Required if `discount_type` is `percent`.
    */
  discountPercent?: number | null;
  /**
    * Description of the unit of time the coupon is for. Used with `free_trial_amount` to determine the duration of time the coupon is for. Required if `discount_type` is `free_trial`. Use `billing_period` to grant a free trial for a number of billing cycles.
    */
  freeTrialUnit?: string | null;
  /**
    * Sets the duration of time the `free_trial_unit` is for. Required if `discount_type` is `free_trial`.
    */
  freeTrialAmount?: number | null;
  /**
    * Fixed discount currencies by currency. Required if the coupon type is `fixed`. This parameter should contain the coupon discount values
    */
  currencies?: CouponPricing[] | null;
  /**
    * How the discount applies over the life of a redemption. Immutable after creation.
    */
  discountApplicationMode?: string | null;
  /**
    * Number of discount periods for draw-down application mode with a time-limited duration. Required when discount_application_mode is draw_down and the duration is temporal. Minimum 1, maximum 9999. Immutable after creation.
    */
  discountPeriods?: number | null;
  /**
    * The coupon is valid for one-time, non-plan charges if true.
    */
  appliesToNonPlanCharges?: boolean | null;
  /**
    * The coupon is valid for all plans if true. If false then `plans` will list the applicable plans.
    */
  appliesToAllPlans?: boolean | null;
  /**
    * To apply coupon to Items in your Catalog, include a list of `item_codes` in the request that the coupon will apply to. Or set value to true to apply to all Items in your Catalog. The following values are not permitted when `applies_to_all_items` is included: `free_trial_amount` and `free_trial_unit`. 
    */
  appliesToAllItems?: boolean | null;
  /**
    * List of plan codes to which this coupon applies. Required if `applies_to_all_plans` is false. Overrides `applies_to_all_plans` when `applies_to_all_plans` is true. 
    */
  planCodes?: string[] | null;
  /**
    * List of item codes to which this coupon applies. Sending `item_codes` is only permitted when `applies_to_all_items` is set to false. The following values are not permitted when `item_codes` is included: `free_trial_amount` and `free_trial_unit`. 
    */
  itemCodes?: string[] | null;
  /**
    * This field does not apply when the discount_type is `free_trial`. - "single_use" coupons applies to the first invoice only. - "temporal" coupons will apply to invoices for the duration determined by the `temporal_unit` and `temporal_amount` attributes. - "forever" coupons will apply to invoices forever. 
    */
  duration?: string | null;
  /**
    * If `duration` is "temporal" than `temporal_amount` is an integer which is multiplied by `temporal_unit` to define the duration that the coupon will be applied to invoices for. When `temporal_unit` is "billing_period", this is the number of complete billing cycles.
    */
  temporalAmount?: number | null;
  /**
    * If `duration` is "temporal" than `temporal_unit` is multiplied by `temporal_amount` to define the duration that the coupon will be applied to invoices for. Use "billing_period" to apply the coupon for a fixed number of billing cycles. Requires `redemption_resource=subscription`. Not compatible with `discount_type=free_trial`; use `free_trial_unit=billing_period` and `free_trial_amount` instead.
    */
  temporalUnit?: string | null;
  /**
    * Whether the coupon is "single_code" or "bulk". Bulk coupons will require a `unique_code_template` and will generate unique codes through the `/generate` endpoint.
    */
  couponType?: string | null;
  /**
    * On a bulk coupon, the template from which unique coupon codes are generated. - You must start the template with your coupon_code wrapped in single quotes. - Outside of single quotes, use a 9 for a character that you want to be a random number. - Outside of single quotes, use an "x" for a character that you want to be a random letter. - Outside of single quotes, use an * for a character that you want to be a random number or letter. - Use single quotes ' ' for characters that you want to remain static. These strings can be alphanumeric and may contain a - _ or +. For example: "'abc-'****'-def'" 
    */
  uniqueCodeTemplate?: string | null;
  /**
    * Whether the discount is for all eligible charges on the account, or only a specific subscription.
    */
  redemptionResource?: string | null;

}

export interface CouponPricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * The fixed discount (in dollars) for the corresponding currency.
    */
  discount?: number | null;

}

export interface CouponUpdate {
  /**
    * The internal name for the coupon.
    */
  name?: string | null;
  /**
    * A maximum number of redemptions for the coupon. The coupon will expire when it hits its maximum redemptions.
    */
  maxRedemptions?: number | null;
  /**
    * Redemptions per account is the number of times a specific account can redeem the coupon. Set redemptions per account to `1` if you want to keep customers from gaming the system and getting more than one discount from the coupon campaign.
    */
  maxRedemptionsPerAccount?: number | null;
  /**
    * This description will show up when a customer redeems a coupon on your Hosted Payment Pages, or if you choose to show the description on your own checkout page.
    */
  hostedDescription?: string | null;
  /**
    * Description of the coupon on the invoice.
    */
  invoiceDescription?: string | null;
  /**
    * The date and time the coupon will expire and can no longer be redeemed. Time is always 11:59:59, the end-of-day Pacific time. Mutually exclusive with redeem_by_interval_unit/redeem_by_interval_amount.
    */
  redeemByDate?: string | null;
  /**
    * Unit of the relative redemption window. Must be paired with redeem_by_interval_amount. Mutually exclusive with redeem_by_date. Bulk coupons only.
    */
  redeemByIntervalUnit?: string | null;
  /**
    * Quantity of redeem_by_interval_unit. Must be paired with redeem_by_interval_unit.
    */
  redeemByIntervalAmount?: number | null;

}

export interface CouponBulkCreate {
  /**
    * The quantity of unique coupon codes to generate. A bulk coupon can have up to 100,000 unique codes (or your site's configured limit).
    */
  numberOfUniqueCodes?: number | null;

}

export interface CouponBulkCreateSync {
  /**
    * The quantity of unique coupon codes to generate. A bulk coupon can have up to 100,000 unique codes (or your site's configured limit).
    */
  numberOfUniqueCodes?: number | null;

}

export interface GeneralLedgerAccountCreate {
  /**
    * Unique code to identify the ledger account. Each code must start with a letter or number. The following special characters are allowed: `-_.,:` 
    */
  code?: string | null;
  /**
    * Optional description.
    */
  description?: string | null;
  accountType?: string | null;

}

export interface GeneralLedgerAccountUpdate {
  /**
    * Unique code to identify the ledger account. Each code must start with a letter or number. The following special characters are allowed: `-_.,:` 
    */
  code?: string | null;
  /**
    * Optional description.
    */
  description?: string | null;

}

export interface ItemCreate {
  /**
    * Unique code to identify the item.
    */
  code?: string | null;
  /**
    * This name describes your item and will appear on the invoice when it's purchased on a one time basis.
    */
  name?: string | null;
  /**
    * Optional, description.
    */
  description?: string | null;
  /**
    * Optional, stock keeping unit to link the item to other inventory systems.
    */
  externalSku?: string | null;
  /**
    * Accounting code for invoice line items.
    */
  accountingCode?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * `true` exempts tax on the item, `false` applies tax on the item.
    */
  taxExempt?: boolean | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Item Pricing
    */
  currencies?: Pricing[] | null;

}

export interface Pricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  unitAmount?: number | null;
  /**
    * This field is deprecated. Please do not use it.
    */
  taxInclusive?: boolean | null;

}

export interface ItemUpdate {
  /**
    * Unique code to identify the item.
    */
  code?: string | null;
  /**
    * This name describes your item and will appear on the invoice when it's purchased on a one time basis.
    */
  name?: string | null;
  /**
    * Optional, description.
    */
  description?: string | null;
  /**
    * Optional, stock keeping unit to link the item to other inventory systems.
    */
  externalSku?: string | null;
  /**
    * Accounting code for invoice line items.
    */
  accountingCode?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the item is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * `true` exempts tax on the item, `false` applies tax on the item.
    */
  taxExempt?: boolean | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Item Pricing
    */
  currencies?: Pricing[] | null;

}

export interface MeasuredUnitCreate {
  /**
    * Unique internal name of the measured unit on your site.
    */
  name?: string | null;
  /**
    * Display name for the measured unit.
    */
  displayName?: string | null;
  /**
    * Optional internal description.
    */
  description?: string | null;

}

export interface MeasuredUnitUpdate {
  /**
    * Unique internal name of the measured unit on your site.
    */
  name?: string | null;
  /**
    * Display name for the measured unit.
    */
  displayName?: string | null;
  /**
    * Optional internal description.
    */
  description?: string | null;

}

export interface ExternalProductCreate {
  /**
    * External product name.
    */
  name?: string | null;
  /**
    * Recurly plan UUID.
    */
  planId?: string | null;
  /**
    * List of external product references of the external product.
    */
  externalProductReferences?: ExternalProductReferenceBase[] | null;

}

export interface ExternalProductReferenceBase {
  /**
    * A code which associates the external product to a corresponding object or resource in an external platform like the Apple App Store or Google Play Store.
    */
  referenceCode?: string | null;
  /**
    * Represents the connection type. One of the connection types of your enabled App Connectors
    */
  externalConnectionType?: string | null;

}

export interface ExternalProductUpdate {
  /**
    * Recurly plan UUID.
    */
  planId?: string | null;

}

export interface ExternalProductReferenceCreate {
  /**
    * A code which associates the external product to a corresponding object or resource in an external platform like the Apple App Store or Google Play Store.
    */
  referenceCode?: string | null;
  /**
    * Represents the connection type. One of the connection types of your enabled App Connectors
    */
  externalConnectionType?: string | null;

}

export interface ExternalSubscriptionCreate {
  account?: AccountExternalSubscription | null;
  externalProductReference?: ExternalProductReferenceCreate | null;
  /**
    * Id of the subscription in the external system, i.e. Apple App Store or Google Play Store.
    */
  externalId?: string | null;
  /**
    * When a new billing event occurred on the external subscription in conjunction with a recent billing period, reactivation or upgrade/downgrade.
    */
  lastPurchased?: Date | null;
  /**
    * An indication of whether or not the external subscription will auto-renew at the expiration date.
    */
  autoRenew?: boolean | null;
  /**
    * External subscriptions can be active, canceled, expired, past_due, voided, revoked, or paused.
    */
  state?: string | null;
  /**
    * Identifier of the app that generated the external subscription.
    */
  appIdentifier?: string | null;
  /**
    * An indication of the quantity of a subscribed item's quantity.
    */
  quantity?: number | null;
  /**
    * When the external subscription was activated in the external platform.
    */
  activatedAt?: Date | null;
  /**
    * When the external subscription expires in the external platform.
    */
  expiresAt?: Date | null;
  /**
    * When the external subscription trial period started in the external platform.
    */
  trialStartedAt?: Date | null;
  /**
    * When the external subscription trial period ends in the external platform.
    */
  trialEndsAt?: Date | null;
  /**
    * An indication of whether or not the external subscription was being created by a historical data import.
    */
  imported?: boolean | null;

}

export interface AccountExternalSubscription {
  /**
    * The account code of a new or existing account to be used when creating the external subscription.
    */
  accountCode?: string | null;

}

export interface ExternalSubscriptionUpdate {
  externalProductReference?: ExternalProductReferenceUpdate | null;
  /**
    * Id of the subscription in the external system, i.e. Apple App Store or Google Play Store.
    */
  externalId?: string | null;
  /**
    * When a new billing event occurred on the external subscription in conjunction with a recent billing period, reactivation or upgrade/downgrade.
    */
  lastPurchased?: Date | null;
  /**
    * An indication of whether or not the external subscription will auto-renew at the expiration date.
    */
  autoRenew?: boolean | null;
  /**
    * External subscriptions can be active, canceled, expired, past_due, voided, revoked, or paused.
    */
  state?: string | null;
  /**
    * Identifier of the app that generated the external subscription.
    */
  appIdentifier?: string | null;
  /**
    * An indication of the quantity of a subscribed item's quantity.
    */
  quantity?: number | null;
  /**
    * When the external subscription was activated in the external platform.
    */
  activatedAt?: Date | null;
  /**
    * When the external subscription expires in the external platform.
    */
  expiresAt?: Date | null;
  /**
    * When the external subscription trial period started in the external platform.
    */
  trialStartedAt?: Date | null;
  /**
    * When the external subscription trial period ends in the external platform.
    */
  trialEndsAt?: Date | null;
  /**
    * An indication of whether or not the external subscription was being created by a historical data import.
    */
  imported?: boolean | null;

}

export interface ExternalProductReferenceUpdate {
  /**
    * A code which associates the external product to a corresponding object or resource in an external platform like the Apple App Store or Google Play Store.
    */
  referenceCode?: string | null;
  /**
    * Represents the connection type. One of the connection types of your enabled App Connectors
    */
  externalConnectionType?: string | null;

}

export interface ExternalInvoiceCreate {
  /**
    * An identifier which associates the external invoice to a corresponding object in an external platform.
    */
  externalId?: string | null;
  state?: string | null;
  total?: string | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * When the invoice was created in the external platform.
    */
  purchasedAt?: Date | null;
  lineItems?: ExternalChargeCreate[] | null;
  externalPaymentPhase?: ExternalPaymentPhaseBase | null;
  /**
    * External payment phase ID, e.g. `a34ypb2ef9w1`.
    */
  externalPaymentPhaseId?: string | null;

}

export interface ExternalChargeCreate {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  unitAmount?: string | null;
  quantity?: number | null;
  description?: string | null;
  externalProductReference?: ExternalProductReferenceCreate | null;

}

export interface ExternalPaymentPhaseBase {
  /**
    * Started At
    */
  startedAt?: Date | null;
  /**
    * Ends At
    */
  endsAt?: Date | null;
  /**
    * Starting Billing Period Index
    */
  startingBillingPeriodIndex?: number | null;
  /**
    * Ending Billing Period Index
    */
  endingBillingPeriodIndex?: number | null;
  /**
    * Type of discount offer given, e.g. "FREE_TRIAL"
    */
  offerType?: string | null;
  /**
    * Name of the discount offer given, e.g. "introductory"
    */
  offerName?: string | null;
  /**
    * Number of billing periods
    */
  periodCount?: number | null;
  /**
    * Billing cycle length
    */
  periodLength?: string | null;
  /**
    * Allows up to 9 decimal places
    */
  amount?: string | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;

}

export interface InvoiceUpdate {
  /**
    * This identifies the PO number associated with the invoice. Not editable for credit invoices.
    */
  poNumber?: string | null;
  /**
    * VAT Reverse Charge Notes are editable only if there was a VAT reverse charge applied to the invoice.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * Terms and conditions are an optional note field. Not editable for credit invoices.
    */
  termsAndConditions?: string | null;
  /**
    * Customer notes are an optional note field.
    */
  customerNotes?: string | null;
  /**
    * Integer representing the number of days after an invoice's creation that the invoice will become past due. Changing Net terms changes due_on, and the invoice could move between past due and pending.
    */
  netTerms?: number | null;
  address?: InvoiceAddress | null;
  /**
    * An alphanumeric code shown per gateway on your site's payment gateways page. Set this code to ensure that a given invoice targets a given gateway.
    */
  gatewayCode?: string | null;

}

export interface InvoiceAddress {
  /**
    * Name on account
    */
  nameOnAccount?: string | null;
  /**
    * Company
    */
  company?: string | null;
  /**
    * Phone number
    */
  phone?: string | null;
  /**
    * Street 1
    */
  street1?: string | null;
  /**
    * Street 2
    */
  street2?: string | null;
  /**
    * City
    */
  city?: string | null;
  /**
    * State or province.
    */
  region?: string | null;
  /**
    * Zip or postal code.
    */
  postalCode?: string | null;
  /**
    * Country, 2-letter ISO 3166-1 alpha-2 code.
    */
  country?: string | null;
  /**
    * Code that represents a geographic entity (location or object). Only returned when Vertex or Avalara for Communications is enabled.
    */
  geoCode?: string | null;
  /**
    * First name
    */
  firstName?: string | null;
  /**
    * Last name
    */
  lastName?: string | null;

}

export interface InvoiceCollect {
  /**
    * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
    */
  threeDSecureActionResultTokenId?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * The `billing_info_id` is the value that represents a specific billing info for an end customer. When `billing_info_id` is used to assign billing info to the subscription, all future billing events for the subscription will bill to the specified billing info. `billing_info_id` can ONLY be used for sites utilizing the Wallet feature.
    */
  billingInfoId?: string | null;

}

export interface ExternalTransaction {
  /**
    * Payment method used for external transaction.
    */
  paymentMethod?: string | null;
  /**
    * Used as the transaction's description.
    */
  description?: string | null;
  /**
    * The total amount of the transcaction. Cannot excceed the invoice total.
    */
  amount?: number | null;
  /**
    * Datetime that the external payment was collected. Defaults to current datetime.
    */
  collectedAt?: Date | null;

}

export interface InvoiceRefund {
  /**
    * The type of refund. Amount and line items cannot both be specified in the request.
    */
  type?: string | null;
  /**
    * The amount to be refunded. The amount will be split between the line items. If `type` is "amount" and no amount is specified, it will default to refunding the total refundable amount on the invoice. Can only be present if `type` is "amount". 
    */
  amount?: number | null;
  /**
    * The percentage of the remaining balance to be refunded. The percentage will be split between the line items. If `type` is "percentage" and no percentage is specified, it will default to refunding 100% of the refundable amount on the invoice. Can only be present if `type` is "percentage".
    */
  percentage?: number | null;
  /**
    * The line items to be refunded. This is required when `type=line_items`.
    */
  lineItems?: LineItemRefund[] | null;
  /**
    * Indicates how the invoice should be refunded when both a credit and transaction are present on the invoice: - `transaction_first` – Refunds the transaction first, then any amount is issued as credit back to the account. Default value when Credit Invoices feature is enabled. - `credit_first` – Issues credit back to the account first, then refunds any remaining amount back to the transaction. Default value when Credit Invoices feature is not enabled. - `all_credit` – Issues credit to the account for the entire amount of the refund. Only available when the Credit Invoices feature is enabled. - `all_transaction` – Refunds the entire amount back to transactions, using transactions from previous invoices if necessary. Only available when the Credit Invoices feature is enabled. 
    */
  refundMethod?: string | null;
  /**
    * Used as the Customer Notes on the credit invoice.  This field can only be include when the Credit Invoices feature is enabled. 
    */
  creditCustomerNotes?: string | null;
  /**
    * Indicates that the refund was settled outside of Recurly, and a manual transaction should be created to track it in Recurly.  Required when: - refunding a manually collected charge invoice, and `refund_method` is not `all_credit` - refunding a credit invoice that refunded manually collecting invoices - refunding a credit invoice for a partial amount  This field can only be included when the Credit Invoices feature is enabled. 
    */
  externalRefund?: ExternalRefund | null;

}

export interface LineItemRefund {
  /**
    * Line item ID
    */
  id?: string | null;
  /**
    * Line item quantity to be refunded. Must be less than or equal to the `quantity_remaining`. If `quantity_decimal`, `amount`, and `percentage` are not present, `quantity` is required. If `amount` or `percentage` is present, `quantity` must be absent.
    */
  quantity?: number | null;
  /**
    * Decimal quantity to refund. The `quantity_decimal` will be used to refund charges that has a NOT null quantity decimal. Must be less than or equal to the `quantity_decimal_remaining`. If `quantity`, `amount`, and `percentage` are not present, `quantity_decimal` is required. If `amount` or `percentage` is present, `quantity_decimal` must be absent. The Decimal Quantity feature must be enabled to utilize this field.
    */
  quantityDecimal?: string | null;
  /**
    * The specific amount to be refunded from the adjustment. Must be less than or equal to the adjustment's remaining balance. If `quantity`, `quantity_decimal` and `percentage` are not present, `amount` is required. If `quantity`, `quantity_decimal`, or `percentage` is present, `amount` must be absent.
    */
  amount?: number | null;
  /**
    * The percentage of the adjustment's remaining balance to refund. If `quantity`, `quantity_decimal` and `amount_in_cents` are not present, `percentage` is required. If `quantity`, `quantity_decimal` or `amount_in_cents` is present, `percentage` must be absent.
    */
  percentage?: number | null;
  /**
    * Set to `true` if the line item should be prorated; set to `false` if not. This can only be used on line items that have a start and end date. 
    */
  prorate?: boolean | null;

}

export interface ExternalRefund {
  /**
    * Payment method used for external refund transaction.
    */
  paymentMethod?: string | null;
  /**
    * Used as the refund transactions' description.
    */
  description?: string | null;
  /**
    * Date the external refund payment was made. Defaults to the current date-time.
    */
  refundedAt?: Date | null;

}

export interface RecoveryInvoiceCreate {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Date invoice was originally due. Must be in the past.
    */
  dueAt?: Date | null;
  /**
    * This identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * Must be set to `true` to acknowledge that the invoice is eligible for external recovery. Requests with `false`, omitted, or non-boolean values will be rejected.
    */
  externalRecoveryEligible?: boolean | null;
  account?: RecoveryAccountCreate | null;
  /**
    * Line items to include on the invoice. Currency is specified at the root level and must not be included in individual line items.
    */
  lineItems?: RecoveryLineItemCreate[] | null;
  /**
    * Optionally overrides the suffix component of the composed transaction descriptor. If omitted, the suffix is derived from the subscription's plan name or the invoice description, with a Trial prefix on Visa trial conversions. Subject to gateway availability and payment method support.
    */
  transactionDescriptorSuffix?: string | null;

}

export interface RecoveryAccountCreate {
  address?: RecoveryAddress | null;
  /**
    * If the premium Wallet feature is enabled, more than one payment method can be associated with an account, and one can be designated as a primary and one as a backup. Without the Wallet feature, only one payment method will be accepted.
    */
  billingInfos?: RecoveryBillingInfoCreate[] | null;
  /**
    * The unique identifier of the account. This cannot be changed once the account is created.
    */
  code?: string | null;
  /**
    * The email address used for communicating with this customer.
    */
  email?: string | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;

}

export interface RecoveryAddress {
  /**
    * Phone number
    */
  phone?: string | null;
  /**
    * Street 1
    */
  street1?: string | null;
  /**
    * Street 2
    */
  street2?: string | null;
  /**
    * City
    */
  city?: string | null;
  /**
    * State or province.
    */
  region?: string | null;
  /**
    * Zip or postal code.
    */
  postalCode?: string | null;
  /**
    * Country, 2-letter ISO 3166-1 alpha-2 code.
    */
  country?: string | null;

}

export interface RecoveryBillingInfoCreate {
  /**
    * First name
    */
  firstName?: string | null;
  /**
    * Last name
    */
  lastName?: string | null;
  /**
    * Company name
    */
  company?: string | null;
  address?: RecoveryAddress | null;
  /**
    * *STRONGLY RECOMMENDED* Customer's IP address when updating their billing information.
    */
  ipAddress?: string | null;
  /**
    * Required unless `number` is supplied — a full PAN is not constrained to a specific gateway, so `gateway_code` is optional in that case. Depending on dunning campaign configuration, `gateway_code` may be required even when `number` is supplied, since the recovery transaction is attributed to a specific gateway. 
    */
  gatewayCode?: string | null;
  /**
    * Full card number (PAN). Spaces and dashes are accepted. When supplied, `month`, `year` and `network_transaction_id` are required, and `payment_method` is not accepted. 
    */
  number?: string | null;
  /**
    * Required when `number` is supplied.
    */
  month?: string | null;
  /**
    * Required when `number` is supplied.
    */
  year?: string | null;
  /**
    * The `primary_payment_method` field is used to designate the primary billing info on the account. An account can have a maximum of 1 primary. If a user sets a different payment method as a primary, then the existing primary will no longer be marked as such.
    */
  primaryPaymentMethod?: boolean | null;
  /**
    * The `backup_payment_method` field is used to designate a billing info as a backup on the account that will be tried if the initial billing info used for an invoice is declined. All payment methods, including the billing info marked `primary_payment_method` can be set as a backup. An account can have a maximum of 1 backup, if a user sets a different payment method as a backup, the existing backup will no longer be marked as such.
    */
  backupPaymentMethod?: boolean | null;
  /**
    * Array of Payment Gateway References, each a reference to a third-party gateway object of varying types. Cannot be combined with `number`. 
    */
  paymentGatewayReferences?: PaymentGatewayReferences[] | null;
  /**
    * Merchant-supplied fallback payment method metadata. Recurly's own gateway-token lookup is authoritative and will override any of these fields it can determine itself; these fields are only used to fill gaps when that lookup is unavailable. Not accepted when `number` is supplied.
    */
  paymentMethod?: RecoveryPaymentMethodCreate | null;
  /**
    * Network transaction ID from the previous customer-in-session subscription signup or billing info storage. Required when `number` is supplied.  - 10-15 alphanumeric characters for Mastercard - 14-15 alphanumeric for Visa - 15 digits for all other brands - 16 alphanumeric characters for Cartes Bancaires, which are processed as Visa or Mastercard 
    */
  networkTransactionId?: string | null;
  /**
    * Transactions from previous collection attempts for this payment method. Optional, unless this billing_info is the primary payment method and the account's dunning campaign skips Recurly's own retry attempts entirely -- in that case at least one entry is required.
    */
  transactions?: RecoveryTransactionCreate[] | null;

}

export interface RecoveryPaymentMethodCreate {
  /**
    * The payment method type.
    */
  object?: string | null;
  /**
    * The card brand (e.g. `Visa`, `MasterCard`). Present for `credit_card`, `apple_pay`, and `google_pay`/`google_pay_device_pan`; omitted for `paypal_billing_agreement`.
    */
  cardType?: string | null;
  /**
    * For a plain card, the card's own first six digits (BIN).  For a tokenized wallet payment (`apple_pay`, `google_pay`, or `google_pay_device_pan`), this is the DPAN's (the wallet/device token's own number) first six digits — **not** the underlying card's (FPAN). The FPAN is never accepted or represented; no separate wallet-specific field is provided. 
    */
  firstSix?: string | null;
  /**
    * The card's (or, for a tokenized wallet payment, the DPAN's) last four digits. See `first_six` for the DPAN-vs-FPAN distinction on wallets.
    */
  lastFour?: string | null;
  /**
    * Expiration month.
    */
  expMonth?: number | null;
  /**
    * Expiration year.
    */
  expYear?: number | null;

}

export interface RecoveryTransactionCreate {
  /**
    * The error code returned by the payment gateway for the original payment collection attempt.
    */
  gatewayErrorCode?: string | null;
  /**
    * The advice code returned by the payment gateway for the original payment collection attempt. This field is only applicable for certain gateways.
    */
  merchantAdviceCode?: string | null;
  /**
    * The date the original payment collection was attempted.
    */
  attemptedCollectionDate?: Date | null;

}

export interface RecoveryLineItemCreate {
  /**
    * The tax amount for the line item.
    */
  tax?: number | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * Optional field to track a product code or SKU for the line item. This can be used to later reporting on product purchases.
    */
  productCode?: string | null;
  /**
    * This number will be multiplied by the unit amount to compute the subtotal before any discounts or taxes.
    */
  quantity?: number | null;
  /**
    * Description that appears on the invoice.
    */
  description?: string | null;
  /**
    * A positive or negative amount will result in a positive `unit_amount`.
    */
  unitAmount?: number | null;

}

export interface PlanCreate {
  /**
    * Unique code to identify the plan. This is used in Hosted Payment Page URLs and in the invoice exports.
    */
  code?: string | null;
  /**
    * This name describes your plan and will appear on the Hosted Payment Page and the subscriber's invoice.
    */
  name?: string | null;
  /**
    * A fixed pricing model has the same price for each billing period. A ramp pricing model defines a set of Ramp Intervals, where a subscription changes price on a specified cadence of billing periods. The price change could be an increase or decrease. 
    */
  pricingModel?: string | null;
  /**
    * Required only when `pricing_model` is `'fixed'`.
    */
  currencies?: PlanPricing[] | null;
  /**
    * Ramp Intervals
    */
  rampIntervals?: PlanRampInterval[] | null;
  /**
    * Setup Fees
    */
  setupFees?: PlanSetupPricingCreate[] | null;
  /**
    * Add Ons
    */
  addOns?: AddOnCreate[] | null;
  /**
    * Unit for the plan's billing interval.
    */
  intervalUnit?: string | null;
  /**
    * Length of the plan's billing interval in `interval_unit`.
    */
  intervalLength?: number | null;
  /**
    * Optional description, not displayed.
    */
  description?: string | null;
  /**
    * Accounting code for invoice line items for the plan. If no value is provided, it defaults to plan's code.
    */
  accountingCode?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * Accounting code for invoice line items for the plan's setup fee. If no value is provided, it defaults to plan's accounting code.
    */
  setupFeeAccountingCode?: string | null;
  /**
    * Setup fee revenue schedule type
    */
  setupFeeRevenueScheduleType?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeeLiabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeeRevenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeePerformanceObligationId?: string | null;
  /**
    * Units for the plan's trial period.
    */
  trialUnit?: string | null;
  /**
    * Length of plan's trial period in `trial_units`. `0` means `no trial`.
    */
  trialLength?: number | null;
  /**
    * Allow free trial subscriptions to be created without billing info. Should not be used if billing info is needed for initial invoice due to existing uninvoiced charges or setup fee.
    */
  trialRequiresBillingInfo?: boolean | null;
  /**
    * Automatically terminate subscriptions after a defined number of billing cycles. Number of billing cycles before the plan automatically stops renewing, defaults to `null` for continuous, automatic renewal.
    */
  totalBillingCycles?: number | null;
  /**
    * Subscriptions will automatically inherit this value once they are active. If `auto_renew` is `true`, then a subscription will automatically renew its term at renewal. If `auto_renew` is `false`, then a subscription will expire at the end of its term. `auto_renew` can be overridden on the subscription record itself.
    */
  autoRenew?: boolean | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * `true` exempts tax on the plan, `false` applies tax on the plan.
    */
  taxExempt?: boolean | null;
  /**
    * Used by Vertex for tax calculations. Possible values are `sale`, `rental`, `lease`.
    */
  vertexTransactionType?: string | null;
  /**
    * Hosted pages settings
    */
  hostedPages?: PlanHostedPages | null;
  /**
    * Used to determine whether items can be assigned as add-ons to individual subscriptions. If `true`, items can be assigned as add-ons to individual subscription add-ons. If `false`, only plan add-ons can be used. 
    */
  allowAnyItemOnSubscriptions?: boolean | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this plan. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;

}

export interface PlanPricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * This field is deprecated, please use top level `setup_fees` instead. Amount of one-time setup fee automatically charged at the beginning of a subscription billing cycle. For subscription plans with a trial, the setup fee will be charged at the time of signup. Setup fees do not increase with the quantity of a subscription plan.
    */
  setupFee?: number | null;
  /**
    * This field should not be sent when the pricing model is `'ramp'`.
    */
  unitAmount?: number | null;
  /**
    * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
    */
  priceSegmentId?: string | null;
  /**
    * This field is deprecated. Please do not use it.
    */
  taxInclusive?: boolean | null;

}

export interface PlanRampInterval {
  /**
    * Represents the billing cycle where a ramp interval starts.
    */
  startingBillingCycle?: number | null;
  /**
    * Represents the price for the ramp interval.
    */
  currencies?: PlanRampPricing[] | null;

}

export interface PlanRampPricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Represents the price for the Ramp Interval.
    */
  unitAmount?: number | null;
  /**
    * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
    */
  priceSegmentId?: string | null;

}

export interface PlanSetupPricingCreate {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Amount of one-time setup fee automatically charged at the beginning of a subscription billing cycle. For subscription plans with a trial, the setup fee will be charged at the time of signup. Setup fees do not increase with the quantity of a subscription plan.
    */
  unitAmount?: number | null;

}

export interface AddOnCreate {
  /**
    * Unique code to identify an item. Available when the `Credit Invoices` feature is enabled. If `item_id` and `item_code` are both present, `item_id` will be used.
    */
  itemCode?: string | null;
  /**
    * System-generated unique identifier for an item. Available when the `Credit Invoices` feature is enabled. If `item_id` and `item_code` are both present, `item_id` will be used.
    */
  itemId?: string | null;
  /**
    * The unique identifier for the add-on within its plan. If `item_code`/`item_id` is part of the request then `code` must be absent. If `item_code`/`item_id` is not present `code` is required.
    */
  code?: string | null;
  /**
    * Describes your add-on and will appear in subscribers' invoices. If `item_code`/`item_id` is part of the request then `name` must be absent. If `item_code`/`item_id` is not present `name` is required.
    */
  name?: string | null;
  /**
    * Whether the add-on type is fixed, or usage-based.
    */
  addOnType?: string | null;
  /**
    * Type of usage, required if `add_on_type` is `usage`. See our [Guide](https://recurly.com/developers/guides/usage-based-billing-guide.html) for an overview of how to configure usage add-ons. 
    */
  usageType?: string | null;
  /**
    * The type of calculation to be employed for an add-on.  Cumulative billing will sum all usage records created in the current billing cycle.  Last-in-period billing will apply only the most recent usage record in the billing period.  If no value is specified, cumulative billing will be used.
    */
  usageCalculationType?: string | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0. Required if `add_on_type` is usage, `tier_type` is `flat` and `usage_type` is percentage. Must be omitted otherwise.
    */
  usagePercentage?: number | null;
  /**
    * System-generated unique identifier for a measured unit to be associated with the add-on. Either `measured_unit_id` or `measured_unit_name` are required when `add_on_type` is `usage`. If `measured_unit_id` and `measured_unit_name` are both present, `measured_unit_id` will be used.
    */
  measuredUnitId?: string | null;
  /**
    * Name of a measured unit to be associated with the add-on. Either `measured_unit_id` or `measured_unit_name` are required when `add_on_type` is `usage`. If `measured_unit_id` and `measured_unit_name` are both present, `measured_unit_id` will be used.
    */
  measuredUnitName?: string | null;
  /**
    * Plan ID
    */
  planId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * Accounting code for invoice line items for this add-on. If no value is provided, it defaults to add-on's code. If `item_code`/`item_id` is part of the request then `accounting_code` must be absent.
    */
  accountingCode?: string | null;
  /**
    * When this add-on is invoiced, the line item will use this revenue schedule. If `item_code`/`item_id` is part of the request then `revenue_schedule_type` must be absent in the request as the value will be set from the item.
    */
  revenueScheduleType?: string | null;
  /**
    * Determines if the quantity field is displayed on the hosted pages for the add-on.
    */
  displayQuantity?: boolean | null;
  /**
    * Default quantity for the hosted pages.
    */
  defaultQuantity?: number | null;
  /**
    * Whether the add-on is optional for the customer to include in their purchase on the hosted payment page. If false, the add-on will be included when a subscription is created through the Recurly UI. However, the add-on will not be included when a subscription is created through the API.
    */
  optional?: boolean | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `AddOn`, then the `avalara_transaction_type` must be absent.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `AddOn`, then the `avalara_service_type` must be absent.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes. If `item_code`/`item_id` is part of the request then `tax_code` must be absent.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * * If `item_code`/`item_id` is part of the request and the item has a default currency, then `currencies` is optional. If the item does not have a default currency, then `currencies` is required. If `item_code`/`item_id` is not present `currencies` is required. * If the add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then `currencies` must be absent. * Must be absent if `add_on_type` is `usage` and `usage_type` is `percentage`. 
    */
  currencies?: AddOnPricing[] | null;
  /**
    * The pricing model for the add-on.  For more information, [click here](https://docs.recurly.com/docs/billing-models#section-quantity-based). See our [Guide](https://recurly.com/developers/guides/item-addon-guide.html) for an overview of how to configure quantity-based pricing models. 
    */
  tierType?: string | null;
  /**
    * The time at which usage totals are reset for billing purposes. Allows for `tiered` add-ons to accumulate usage over the course of multiple billing periods. 
    */
  usageTimeframe?: string | null;
  /**
    * If the tier_type is `flat`, then `tiers` must be absent. The `tiers` object must include one to many tiers with `ending_quantity` and `unit_amount` for the desired `currencies`. There must be one tier without an `ending_quantity` value which represents the final tier. 
    */
  tiers?: Tier[] | null;
  /**
    * Array of objects which must have at least one set of tiers per currency and the currency code. The tier_type must be `volume` or `tiered`, if not, it must be absent. There must be one tier without an `ending_amount` value which represents the final tier. This feature is currently in development and requires approval and enablement, please contact support. 
    */
  percentageTiers?: PercentageTiersByCurrency[] | null;

}

export interface AddOnPricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Allows up to 2 decimal places. Required unless `unit_amount_decimal` is provided.
    */
  unitAmount?: number | null;
  /**
    * Allows up to 9 decimal places. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
    */
  unitAmountDecimal?: string | null;
  /**
    * This field is deprecated. Please do not use it.
    */
  taxInclusive?: boolean | null;

}

export interface Tier {
  /**
    * Ending quantity for the tier.  This represents a unit amount for unit-priced add ons. Must be left empty if it is the final tier.
    */
  endingQuantity?: number | null;
  /**
    * (deprecated) -- Use the percentage_tiers object instead.
    */
  usagePercentage?: string | null;
  /**
    * Tier pricing
    */
  currencies?: TierPricing[] | null;

}

export interface TierPricing {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Allows up to 2 decimal places. Required unless `unit_amount_decimal` is provided.
    */
  unitAmount?: number | null;
  /**
    * Allows up to 9 decimal places. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
    */
  unitAmountDecimal?: string | null;

}

export interface PercentageTiersByCurrency {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Tiers
    */
  tiers?: PercentageTier[] | null;

}

export interface PercentageTier {
  /**
    * Ending amount for the tier. Allows up to 2 decimal places. Must be left empty if it is the final tier.
    */
  endingAmount?: number | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places represented as a string. 
    */
  usagePercentage?: string | null;

}

export interface PlanHostedPages {
  /**
    * URL to redirect to after signup on the hosted payment pages.
    */
  successUrl?: string | null;
  /**
    * URL to redirect to on canceled signup on the hosted payment pages.
    */
  cancelUrl?: string | null;
  /**
    * If `true`, the customer will be sent directly to your `success_url` after a successful signup, bypassing Recurly's hosted confirmation page.
    */
  bypassConfirmation?: boolean | null;
  /**
    * Determines if the quantity field is displayed on the hosted pages for the plan.
    */
  displayQuantity?: boolean | null;

}

export interface PlanUpdate {
  /**
    * This field has no effect on the request/response.
    */
  id?: string | null;
  /**
    * Unique code to identify the plan. This is used in Hosted Payment Page URLs and in the invoice exports.
    */
  code?: string | null;
  /**
    * This name describes your plan and will appear on the Hosted Payment Page and the subscriber's invoice.
    */
  name?: string | null;
  /**
    * Required only when `pricing_model` is `'fixed'`.
    */
  currencies?: PlanPricing[] | null;
  /**
    * Ramp Intervals
    */
  rampIntervals?: PlanRampInterval[] | null;
  /**
    * Setup Fees
    */
  setupFees?: PlanSetupPricingCreate[] | null;
  /**
    * Optional description, not displayed.
    */
  description?: string | null;
  /**
    * Accounting code for invoice line items for the plan. If no value is provided, it defaults to plan's code.
    */
  accountingCode?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * Accounting code for invoice line items for the plan's setup fee. If no value is provided, it defaults to plan's accounting code.
    */
  setupFeeAccountingCode?: string | null;
  /**
    * Setup fee revenue schedule type
    */
  setupFeeRevenueScheduleType?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeeLiabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeeRevenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  setupFeePerformanceObligationId?: string | null;
  /**
    * Units for the plan's trial period.
    */
  trialUnit?: string | null;
  /**
    * Length of plan's trial period in `trial_units`. `0` means `no trial`.
    */
  trialLength?: number | null;
  /**
    * Allow free trial subscriptions to be created without billing info. Should not be used if billing info is needed for initial invoice due to existing uninvoiced charges or setup fee.
    */
  trialRequiresBillingInfo?: boolean | null;
  /**
    * Automatically terminate subscriptions after a defined number of billing cycles. Number of billing cycles before the plan automatically stops renewing, defaults to `null` for continuous, automatic renewal.
    */
  totalBillingCycles?: number | null;
  /**
    * Subscriptions will automatically inherit this value once they are active. If `auto_renew` is `true`, then a subscription will automatically renew its term at renewal. If `auto_renew` is `false`, then a subscription will expire at the end of its term. `auto_renew` can be overridden on the subscription record itself.
    */
  autoRenew?: boolean | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the plan is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * `true` exempts tax on the plan, `false` applies tax on the plan.
    */
  taxExempt?: boolean | null;
  /**
    * Used by Vertex for tax calculations. Possible values are `sale`, `rental`, `lease`.
    */
  vertexTransactionType?: string | null;
  /**
    * Hosted pages settings
    */
  hostedPages?: PlanHostedPages | null;
  /**
    * Used to determine whether items can be assigned as add-ons to individual subscriptions. If `true`, items can be assigned as add-ons to individual subscription add-ons. If `false`, only plan add-ons can be used. 
    */
  allowAnyItemOnSubscriptions?: boolean | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this plan. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;

}

export interface AddOnUpdate {
  /**
    * Add-on ID
    */
  id?: string | null;
  /**
    * The unique identifier for the add-on within its plan. If an `Item` is associated to the `AddOn` then `code` must be absent.
    */
  code?: string | null;
  /**
    * Describes your add-on and will appear in subscribers' invoices. If an `Item` is associated to the `AddOn` then `name` must be absent.
    */
  name?: string | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0. Required if `add_on_type` is usage, `tier_type` is `flat` and `usage_type` is percentage. Must be omitted otherwise.
    */
  usagePercentage?: number | null;
  /**
    * The type of calculation to be employed for an add-on.  Cumulative billing will sum all usage records created in the current billing cycle.  Last-in-period billing will apply only the most recent usage record in the billing period.  If no value is specified, cumulative billing will be used.
    */
  usageCalculationType?: string | null;
  /**
    * System-generated unique identifier for a measured unit to be associated with the add-on. Either `measured_unit_id` or `measured_unit_name` are required when `add_on_type` is `usage`. If `measured_unit_id` and `measured_unit_name` are both present, `measured_unit_id` will be used.
    */
  measuredUnitId?: string | null;
  /**
    * Name of a measured unit to be associated with the add-on. Either `measured_unit_id` or `measured_unit_name` are required when `add_on_type` is `usage`. If `measured_unit_id` and `measured_unit_name` are both present, `measured_unit_id` will be used.
    */
  measuredUnitName?: string | null;
  /**
    * Accounting code for invoice line items for this add-on. If no value is provided, it defaults to add-on's code. If an `Item` is associated to the `AddOn` then `accounting code` must be absent.
    */
  accountingCode?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;
  /**
    * When this add-on is invoiced, the line item will use this revenue schedule. If `item_code`/`item_id` is part of the request then `revenue_schedule_type` must be absent in the request as the value will be set from the item.
    */
  revenueScheduleType?: string | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `AddOn`, then the `avalara_transaction_type` must be absent.
    */
  avalaraTransactionType?: number | null;
  /**
    * Used by Avalara for Communications taxes. The transaction type in combination with the service type describe how the add-on is taxed. Refer to [the documentation](https://help.avalara.com/AvaTax_for_Communications/Tax_Calculation/AvaTax_for_Communications_Tax_Engine/Mapping_Resources/TM_00115_AFC_Modules_Corresponding_Transaction_Types) for more available t/s types. If an `Item` is associated to the `AddOn`, then the `avalara_service_type` must be absent.
    */
  avalaraServiceType?: number | null;
  /**
    * Optional field used by Avalara, Vertex, and Recurly's In-the-Box tax solution to determine taxation rules. You can pass in specific tax codes using any of these tax integrations. For Recurly's In-the-Box tax offering you can also choose to instead use simple values of `unknown`, `physical`, or `digital` tax codes. If an `Item` is associated to the `AddOn` then `tax_code` must be absent.
    */
  taxCode?: string | null;
  /**
    * The Harmonized System (HS) code is an internationally standardized system of names and numbers to classify traded products. The HS code, sometimes called Commodity Code, is used by customs authorities around the world to identify products when assessing duties and taxes. The HS code may also be referred to as the tariff code or customs code. Values should contain only digits and decimals.
    */
  harmonizedSystemCode?: string | null;
  /**
    * Determines if the quantity field is displayed on the hosted pages for the add-on.
    */
  displayQuantity?: boolean | null;
  /**
    * Default quantity for the hosted pages.
    */
  defaultQuantity?: number | null;
  /**
    * Whether the add-on is optional for the customer to include in their purchase on the hosted payment page. If false, the add-on will be included when a subscription is created through the Recurly UI. However, the add-on will not be included when a subscription is created through the API.
    */
  optional?: boolean | null;
  /**
    * If the add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then currencies must be absent. Must also be absent if `add_on_type` is `usage` and `usage_type` is `percentage`. 
    */
  currencies?: AddOnPricing[] | null;
  /**
    * If the tier_type is `flat`, then `tiers` must be absent. The `tiers` object must include one to many tiers with `ending_quantity` and `unit_amount` for the desired `currencies`. There must be one tier without an `ending_quantity` value which represents the final tier. 
    */
  tiers?: Tier[] | null;
  /**
    * `percentage_tiers` is an array of objects, which must have the set of tiers per currency and the currency code. The tier_type must be `volume` or `tiered`, if not, it must be absent. There must be one tier without an `ending_amount` value which represents the final tier. This feature is currently in development and requires approval and enablement, please contact support. 
    */
  percentageTiers?: PercentageTiersByCurrency[] | null;

}

export interface ShippingMethodCreate {
  /**
    * The internal name used identify the shipping method.
    */
  code?: string | null;
  /**
    * The name of the shipping method displayed to customers.
    */
  name?: string | null;
  /**
    * Accounting code for shipping method.
    */
  accountingCode?: string | null;
  /**
    * Used by Avalara, Vertex, and Recurly’s built-in tax feature. The tax code values are specific to each tax system. If you are using Recurly’s built-in taxes the values are:  - `FR` – Common Carrier FOB Destination - `FR022000` – Common Carrier FOB Origin - `FR020400` – Non Common Carrier FOB Destination - `FR020500` – Non Common Carrier FOB Origin - `FR010100` – Delivery by Company Vehicle Before Passage of Title - `FR010200` – Delivery by Company Vehicle After Passage of Title - `NT` – Non-Taxable 
    */
  taxCode?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;

}

export interface ShippingMethodUpdate {
  /**
    * The internal name used identify the shipping method.
    */
  code?: string | null;
  /**
    * The name of the shipping method displayed to customers.
    */
  name?: string | null;
  /**
    * Accounting code for shipping method.
    */
  accountingCode?: string | null;
  /**
    * Used by Avalara, Vertex, and Recurly’s built-in tax feature. The tax code values are specific to each tax system. If you are using Recurly’s built-in taxes the values are:  - `FR` – Common Carrier FOB Destination - `FR022000` – Common Carrier FOB Origin - `FR020400` – Non Common Carrier FOB Destination - `FR020500` – Non Common Carrier FOB Origin - `FR010100` – Delivery by Company Vehicle Before Passage of Title - `FR010200` – Delivery by Company Vehicle After Passage of Title - `NT` – Non-Taxable 
    */
  taxCode?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  liabilityGlAccountId?: string | null;
  /**
    * The ID of a general ledger account. General ledger accounts are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  revenueGlAccountId?: string | null;
  /**
    * The ID of a performance obligation. Performance obligations are only accessible as a part of the Recurly RevRec Standard and Recurly RevRec Advanced features. 
    */
  performanceObligationId?: string | null;

}

export interface SubscriptionCreate {
  /**
    * You must provide either a `plan_code` or `plan_id`. If both are provided the `plan_id` will be used.
    */
  planCode?: string | null;
  /**
    * You must provide either a `plan_code` or `plan_id`. If both are provided the `plan_id` will be used.
    */
  planId?: string | null;
  /**
    * The `business_entity_id` is the value that represents a specific business entity for an end customer. When `business_entity_id` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityId?: string | null;
  /**
    * The `business_entity_code` is the value that represents a specific business entity for an end customer. When `business_entity_code` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityCode?: string | null;
  account?: AccountCreate | null;
  /**
    * The price segment ID, e.g. `e28zov4fw0v2`.
    */
  priceSegmentId?: string | null;
  /**
    * The `billing_info_id` is the value that represents a specific billing info for an end customer. When `billing_info_id` is used to assign billing info to the subscription, all future billing events for the subscription will bill to the specified billing info. `billing_info_id` can ONLY be used for sites utilizing the Wallet feature.
    */
  billingInfoId?: string | null;
  /**
    * Create a shipping address on the account and assign it to the subscription.
    */
  shipping?: SubscriptionShippingCreate | null;
  /**
    * Collection method
    */
  collectionMethod?: string | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Override the unit amount of the subscription plan by setting this value. If not provided, the subscription will inherit the price from the subscription plan for the provided currency.
    */
  unitAmount?: number | null;
  /**
    * Determines whether or not tax is included in the unit amount. The Tax Inclusive Pricing feature (separate from the Mixed Tax Pricing feature) must be enabled to use this flag.
    */
  taxInclusive?: boolean | null;
  /**
    * Optionally override the default quantity of 1.
    */
  quantity?: number | null;
  /**
    * Add-ons
    */
  addOns?: SubscriptionAddOnCreate[] | null;
  /**
    * A list of coupon_codes to be redeemed on the subscription or account during the purchase.
    */
  couponCodes?: string[] | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * If set, overrides the default trial behavior for the subscription. When the current date time or a past date time is provided the subscription will begin with no trial phase (overriding any plan default trial). When a future date time is provided the subscription will begin with a trial phase ending at the specified date time.
    */
  trialEndsAt?: Date | null;
  /**
    * If set, the subscription will begin on this specified date. The subscription will apply the setup fee and trial period, unless the plan has no trial. Omit this field if the subscription should be started immediately.
    */
  startsAt?: Date | null;
  /**
    * If present, this sets the date the subscription's next billing period will start (`current_period_ends_at`). This can be used to align the subscription’s billing to a specific day of the month. The initial invoice will be prorated for the period between the subscription's activation date and the billing period end date. Subsequent periods will be based off the plan interval. For a subscription with a trial period, this will change when the trial expires.
    */
  nextBillDate?: Date | null;
  /**
    * The number of cycles/billing periods in a term. When `remaining_billing_cycles=0`, if `auto_renew=true` the subscription will renew and a new term will begin, otherwise the subscription will expire.
    */
  totalBillingCycles?: number | null;
  /**
    * If `auto_renew=true`, when a term completes, `total_billing_cycles` takes this value as the length of subsequent terms. Defaults to the plan's `total_billing_cycles`.
    */
  renewalBillingCycles?: number | null;
  /**
    * Whether the subscription renews at the end of its term.
    */
  autoRenew?: boolean | null;
  /**
    * The new set of ramp intervals for the subscription.
    */
  rampIntervals?: SubscriptionRampInterval[] | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * This will default to the Terms and Conditions text specified on the Invoice Settings page in your Recurly admin. Specify custom notes to add or override Terms and Conditions. Custom notes will stay with a subscription on all renewals.
    */
  termsAndConditions?: string | null;
  /**
    * This will default to the Customer Notes text specified on the Invoice Settings. Specify custom notes to add or override Customer Notes. Custom notes will stay with a subscription on all renewals.
    */
  customerNotes?: string | null;
  /**
    * If there are pending credits on the account that will be invoiced during the subscription creation, these will be used as the Customer Notes on the credit invoice.
    */
  creditCustomerNotes?: string | null;
  /**
    * This will default to the VAT reverse charge notes text specified on the Invoice Settings. Specify custom notes to add or override VAT reverse charge notes. Custom notes will stay with a subscription on all renewals.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * For manual invoicing, this identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
    */
  netTerms?: number | null;
  /**
    * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
    */
  netTermsType?: string | null;
  /**
    * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
    */
  creditApplicationPolicy?: CreditApplicationPolicy | null;
  /**
    * If present, this subscription's subsequent transactions will use the payment gateway with this code. To select a payment gateway to use when creating a Subscription, be sure to set the `account.billing_info.gateway_code` as well.
    */
  gatewayCode?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * A gift card redemption code to be redeemed on the purchase invoice.
    */
  giftCardRedemptionCode?: string | null;
  /**
    * Optional field to be used only when needing to bypass the 60 second limit on creating subscriptions. Should only be used when creating subscriptions in bulk from the API.
    */
  bulk?: boolean | null;
  /**
    * Allows you to control how any resulting charges will be calculated and prorated.
    */
  prorationSettings?: SubscriptionCreateProrationSettings | null;
  /**
    * Optionally overrides the suffix component of the composed transaction descriptor. If omitted, the suffix is derived from the subscription's plan name or the invoice description, with a Trial prefix on Visa trial conversions. Subject to gateway availability and payment method support.
    */
  transactionDescriptorSuffix?: string | null;

}

export interface SubscriptionShippingCreate {
  address?: ShippingAddressCreate | null;
  /**
    * Assign a shipping address from the account's existing shipping addresses. If `address_id` and `address` are both present, `address` will be used.
    */
  addressId?: string | null;
  /**
    * The id of the shipping method used to deliver the subscription. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodId?: string | null;
  /**
    * The code of the shipping method used to deliver the subscription. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodCode?: string | null;
  /**
    * Assigns the subscription's shipping cost. If this is greater than zero then a `method_id` or `method_code` is required.
    */
  amount?: number | null;
  /**
    * The expected date of the first delivery for the subscription.
    */
  expectedFirstDeliveryAt?: Date | null;

}

export interface SubscriptionAddOnCreate {
  /**
    * If `add_on_source` is set to `plan_add_on` or left blank, then plan's add-on `code` should be used. If `add_on_source` is set to `item`, then the `code` from the associated item should be used. 
    */
  code?: string | null;
  /**
    * Used to determine where the associated add-on data is pulled from. If this value is set to `plan_add_on` or left blank, then add-on data will be pulled from the plan's add-ons. If the associated `plan` has `allow_any_item_on_subscriptions` set to `true` and this field is set to `item`, then the associated add-on data will be pulled from the site's item catalog. 
    */
  addOnSource?: string | null;
  /**
    * Quantity
    */
  quantity?: number | null;
  /**
    * Allows up to 2 decimal places. Optionally, override the add-on's default unit amount. If the plan add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then `unit_amount` cannot be provided. 
    */
  unitAmount?: number | null;
  /**
    * Allows up to 9 decimal places.  Optionally, override the add-on's default unit amount. If the plan add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then `unit_amount_decimal` cannot be provided. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
    */
  unitAmountDecimal?: string | null;
  /**
    * If the plan add-on's `tier_type` is `flat`, then `tiers` must be absent. The `tiers` object must include one to many tiers with `ending_quantity` and `unit_amount`. There must be one tier without an `ending_quantity` value which represents the final tier. See our [Guide](https://recurly.com/developers/guides/item-addon-guide.html) for an overview of how to configure quantity-based pricing models. 
    */
  tiers?: SubscriptionAddOnTier[] | null;
  /**
    * If percentage tiers are provided in the request, all existing percentage tiers on the Subscription Add-on will be removed and replaced by the percentage tiers in the request. There must be one tier without ending_amount value which represents the final tier. Use only if add_on.tier_type is tiered or volume and add_on.usage_type is percentage. This feature is currently in development and requires approval and enablement, please contact support. 
    */
  percentageTiers?: SubscriptionAddOnPercentageTier[] | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0. Required if `add_on_type` is usage and `usage_type` is percentage. Must be omitted otherwise. `usage_percentage` does not support tiers. See our [Guide](https://recurly.com/developers/guides/usage-based-billing-guide.html) for an overview of how to configure usage add-ons.
    */
  usagePercentage?: number | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;

}

export interface SubscriptionAddOnTier {
  /**
    * Ending quantity for the tier.  This represents a unit amount for unit-priced add ons. Must be left empty if it is the final tier.
    */
  endingQuantity?: number | null;
  /**
    * Allows up to 2 decimal places. Optionally, override the tiers' default unit amount. If add-on's `add_on_type` is `usage` and `usage_type` is `percentage`, cannot be provided.
    */
  unitAmount?: number | null;
  /**
    * Allows up to 9 decimal places.  Optionally, override tiers' default unit amount. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. If add-on's `add_on_type` is `usage` and `usage_type` is `percentage`, cannot be provided. 
    */
  unitAmountDecimal?: string | null;
  /**
    * (deprecated) -- Use the percentage_tiers object instead.
    */
  usagePercentage?: string | null;

}

export interface SubscriptionAddOnPercentageTier {
  /**
    * Ending amount for the tier. Allows up to 2 decimal places. Must be left empty if it is the final tier.
    */
  endingAmount?: number | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places represented as a string. 
    */
  usagePercentage?: string | null;

}

export interface SubscriptionRampInterval {
  /**
    * Represents the billing cycle where a ramp interval starts.
    */
  startingBillingCycle?: number | null;
  /**
    * Represents the price for the ramp interval.
    */
  unitAmount?: number | null;

}

export interface SubscriptionCreateProrationSettings {
  /**
    * Determines how the amount charged is determined for this change
    */
  charge?: string | null;

}

export interface SubscriptionUpdate {
  /**
    * Change collection method
    */
  collectionMethod?: string | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * The remaining billing cycles in the current term.
    */
  remainingBillingCycles?: number | null;
  /**
    * If `auto_renew=true`, when a term completes, `total_billing_cycles` takes this value as the length of subsequent terms. Defaults to the plan's `total_billing_cycles`.
    */
  renewalBillingCycles?: number | null;
  /**
    * Whether the subscription renews at the end of its term.
    */
  autoRenew?: boolean | null;
  /**
    * If present, this sets the date the subscription's next billing period will start (`current_period_ends_at`). This can be used to align the subscription’s billing to a specific day of the month. For a subscription in a trial period, this will change when the trial expires. This parameter is useful for postponement of a subscription to change its billing date without proration.
    */
  nextBillDate?: Date | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * Specify custom notes to add or override Terms and Conditions. Custom notes will stay with a subscription on all renewals.
    */
  termsAndConditions?: string | null;
  /**
    * Specify custom notes to add or override Customer Notes. Custom notes will stay with a subscription on all renewals.
    */
  customerNotes?: string | null;
  /**
    * Specify custom notes to add or override VAT reverse charge notes. Custom notes will stay with a subscription on all renewals.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * For manual invoicing, this identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * The price segment ID, e.g. `e28zov4fw0v2`.
    */
  priceSegmentId?: string | null;
  /**
    * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
    */
  netTerms?: number | null;
  /**
    * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
    */
  netTermsType?: string | null;
  /**
    * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
    */
  creditApplicationPolicy?: CreditApplicationPolicy | null;
  /**
    * If present, this subscription's transactions will use the payment gateway with this code.
    */
  gatewayCode?: string | null;
  /**
    * This field is deprecated. Please do not use it.
    */
  taxInclusive?: boolean | null;
  /**
    * Subscription shipping details
    */
  shipping?: SubscriptionShippingUpdate | null;
  /**
    * The `billing_info_id` is the value that represents a specific billing info for an end customer. When `billing_info_id` is used to assign billing info to the subscription, all future billing events for the subscription will bill to the specified billing info. `billing_info_id` can ONLY be used for sites utilizing the Wallet feature.
    */
  billingInfoId?: string | null;
  /**
    * Optionally overrides the suffix component of the composed transaction descriptor. If omitted, the suffix is derived from the subscription's plan name or the invoice description, with a Trial prefix on Visa trial conversions. Subject to gateway availability and payment method support.
    */
  transactionDescriptorSuffix?: string | null;

}

export interface SubscriptionShippingUpdate {
  /**
    * Object type
    */
  object?: string | null;
  address?: ShippingAddressCreate | null;
  /**
    * Assign a shipping address from the account's existing shipping addresses.
    */
  addressId?: string | null;

}

export interface SubscriptionCancel {
  /**
    * The timeframe parameter controls when the expiration takes place. The `bill_date` timeframe causes the subscription to expire when the subscription is scheduled to bill next. The `term_end` timeframe causes the subscription to continue to bill until the end of the subscription term, then expire.
    */
  timeframe?: string | null;

}

export interface SubscriptionPause {
  /**
    * Number of billing cycles to pause the subscriptions. A value of 0 will cancel any pending pauses on the subscription.
    */
  remainingPauseCycles?: number | null;

}

export interface SubscriptionChangeCreate {
  /**
    * The timeframe parameter controls when the upgrade or downgrade takes place. The subscription change can occur now, when the subscription is next billed, or when the subscription term ends. Generally, if you're performing an upgrade, you will want the change to occur immediately (now). If you're performing a downgrade, you should set the timeframe to `term_end` or `bill_date` so the change takes effect at a scheduled billing date. The `renewal` timeframe option is accepted as an alias for `term_end`.
    */
  timeframe?: string | null;
  /**
    * If you want to change to a new plan, you can provide the plan's code or id. If both are provided the `plan_id` will be used.
    */
  planId?: string | null;
  /**
    * If you want to change to a new plan, you can provide the plan's code or id. If both are provided the `plan_id` will be used.
    */
  planCode?: string | null;
  /**
    * The `business_entity_id` is the value that represents a specific business entity for an end customer. When `business_entity_id` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used. Only allowed if the `timeframe` is not `now`.
    */
  businessEntityId?: string | null;
  /**
    * The `business_entity_code` is the value that represents a specific business entity for an end customer. When `business_entity_code` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used. Only allowed if the `timeframe` is not `now`.
    */
  businessEntityCode?: string | null;
  /**
    * The price segment ID, e.g. `e28zov4fw0v2`.
    */
  priceSegmentId?: string | null;
  /**
    * Optionally, sets custom pricing for the subscription, overriding the plan's default unit amount. The subscription's current currency will be used.
    */
  unitAmount?: number | null;
  /**
    * This field is deprecated. Please do not use it.
    */
  taxInclusive?: boolean | null;
  /**
    * Optionally override the default quantity of 1.
    */
  quantity?: number | null;
  /**
    * Shipping addresses are tied to a customer's account. Each account can have up to 20 different shipping addresses, and if you have enabled multiple subscriptions per account, you can associate different shipping addresses to each subscription.
    */
  shipping?: SubscriptionChangeShippingCreate | null;
  /**
    * A list of coupon_codes to be redeemed on the subscription during the change. Only allowed if timeframe is now and you change something about the subscription that creates an invoice.
    */
  couponCodes?: string[] | null;
  /**
    * If you provide a value for this field it will replace any existing add-ons. So, when adding or modifying an add-on, you need to include the existing subscription add-ons. Unchanged add-ons can be included just using the subscription add-on''s ID: `{"id": "abc123"}`. If this value is omitted your existing add-ons will be unaffected. To remove all existing add-ons, this value should be an empty array.'  If a subscription add-on's `code` is supplied without the `id`, `{"code": "def456"}`, the subscription add-on attributes will be set to the current values of the plan add-on unless provided in the request.  - If an `id` is passed, any attributes not passed in will pull from the   existing subscription add-on - If a `code` is passed, any attributes not passed in will pull from the   current values of the plan add-on - Attributes passed in as part of the request will override either of the   above scenarios 
    */
  addOns?: SubscriptionAddOnUpdate[] | null;
  /**
    * Collection method
    */
  collectionMethod?: string | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * For manual invoicing, this identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * Integer normally paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. During a subscription change, it's not necessary to provide both the `Net Terms Type` and `Net Terms` parameters.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
    */
  netTerms?: number | null;
  /**
    * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
    */
  netTermsType?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  billingInfo?: SubscriptionChangeBillingInfoCreate | null;
  /**
    * The new set of ramp intervals for the subscription.
    */
  rampIntervals?: SubscriptionRampInterval[] | null;
  /**
    * Allows you to control how any resulting charges and credits will be calculated and prorated.
    */
  prorationSettings?: ProrationSettings | null;
  /**
    * If present, this sets the date the subscription's next billing period will start (`current_period_ends_at`). When combined with proration_settings, proration calculation should occur, only supported when timeframe is now.
    */
  nextBillDate?: Date | null;

}

export interface SubscriptionChangeShippingCreate {
  /**
    * The id of the shipping method used to deliver the subscription. To remove shipping set this to `null` and the `amount=0`. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodId?: string | null;
  /**
    * The code of the shipping method used to deliver the subscription. To remove shipping set this to `null` and the `amount=0`. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodCode?: string | null;
  /**
    * Assigns the subscription's shipping cost. If this is greater than zero then a `method_id` or `method_code` is required.
    */
  amount?: number | null;
  /**
    * Assign a shipping address from the account's existing shipping addresses. If this and address are both present, address will take precedence.
    */
  addressId?: string | null;
  address?: ShippingAddressCreate | null;

}

export interface SubscriptionAddOnUpdate {
  /**
    * When an id is provided, the existing subscription add-on attributes will persist unless overridden in the request. 
    */
  id?: string | null;
  /**
    * If a code is provided without an id, the subscription add-on attributes will be set to the current value for those attributes on the plan add-on unless provided in the request. If `add_on_source` is set to `plan_add_on` or left blank, then plan's add-on `code` should be used. If `add_on_source` is set to `item`, then the `code` from the associated item should be used. 
    */
  code?: string | null;
  /**
    * Used to determine where the associated add-on data is pulled from. If this value is set to `plan_add_on` or left blank, then add-on data will be pulled from the plan's add-ons. If the associated `plan` has `allow_any_item_on_subscriptions` set to `true` and this field is set to `item`, then the associated add-on data will be pulled from the site's item catalog. 
    */
  addOnSource?: string | null;
  /**
    * Quantity
    */
  quantity?: number | null;
  /**
    * Allows up to 2 decimal places. Optionally, override the add-on's default unit amount. If the plan add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then `unit_amount` cannot be provided. 
    */
  unitAmount?: number | null;
  /**
    * Allows up to 9 decimal places. Optionally, override the add-on's default unit amount. If the plan add-on's `tier_type` is `tiered`, `volume`, or `stairstep`, then `unit_amount_decimal` cannot be provided. If `unit_amount_decimal` is provided, `unit_amount` cannot be provided. 
    */
  unitAmountDecimal?: string | null;
  /**
    * If the plan add-on's `tier_type` is `flat`, then `tiers` must be absent. The `tiers` object must include one to many tiers with `ending_quantity` and `unit_amount`. There must be one tier without an `ending_quantity` value which represents the final tier. 
    */
  tiers?: SubscriptionAddOnTier[] | null;
  /**
    * If percentage tiers are provided in the request, all existing percentage tiers on the Subscription Add-on will be removed and replaced by the percentage tiers in the request. Use only if add_on.tier_type is tiered or volume and add_on.usage_type is percentage. There must be one tier without an `ending_amount` value which represents the final tier. This feature is currently in development and requires approval and enablement, please contact support. 
    */
  percentageTiers?: SubscriptionAddOnPercentageTier[] | null;
  /**
    * The percentage taken of the monetary amount of usage tracked. This can be up to 4 decimal places. A value between 0.0 and 100.0. Required if add_on_type is usage and usage_type is percentage.
    */
  usagePercentage?: number | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;

}

export interface SubscriptionChangeBillingInfoCreate {
  /**
    * A token generated by Recurly.js after completing a 3-D Secure device fingerprinting or authentication challenge.
    */
  threeDSecureActionResultTokenId?: string | null;

}

export interface ProrationSettings {
  /**
    * Determines how the amount charged is determined for this change
    */
  charge?: string | null;
  /**
    * Determines how the amount credited is determined for this change
    */
  credit?: string | null;

}

export interface UsageCreate {
  /**
    * Custom field for recording the id in your own system associated with the usage, so you can provide auditable usage displays to your customers using a GET on this endpoint.
    */
  merchantTag?: string | null;
  /**
    * The amount of usage. Can be positive, negative, or 0. If the Decimal Quantity feature is enabled, this value will be rounded to nine decimal places.  Otherwise, all digits after the decimal will be stripped. If the usage-based add-on is billed with a percentage, your usage should be a monetary amount formatted in cents (e.g., $5.00 is "500").
    */
  amount?: number | null;
  /**
    * When the usage was recorded in your system.
    */
  recordingTimestamp?: Date | null;
  /**
    * When the usage actually happened. This will define the line item dates this usage is billed under and is important for revenue recognition.
    */
  usageTimestamp?: Date | null;

}

export interface PurchaseCreate {
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  account?: AccountPurchase | null;
  /**
    * The `billing_info_id` is the value that represents a specific billing info for an end customer. When `billing_info_id` is used to assign billing info to the subscription, all future billing events for the subscription will bill to the specified billing info. `billing_info_id` can ONLY be used for sites utilizing the Wallet feature.
    */
  billingInfoId?: string | null;
  /**
    * The `business_entity_id` is the value that represents a specific business entity for an end customer. When `business_entity_id` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityId?: string | null;
  /**
    * The `business_entity_code` is the value that represents a specific business entity for an end customer. When `business_entity_code` is used to assign a business entity to the subscription, all future billing events for the subscription will bill to the specified business entity. Available when the `Multiple Business Entities` feature is enabled. If both `business_entity_id` and `business_entity_code` are present, `business_entity_id` will be used.
    */
  businessEntityCode?: string | null;
  /**
    * Must be set to manual in order to preview a purchase for an Account that does not have payment information associated with the Billing Info.
    */
  collectionMethod?: string | null;
  /**
    * For manual invoicing, this identifies the PO number associated with the subscription.
    */
  poNumber?: string | null;
  /**
    * Integer paired with `Net Terms Type` and representing the number of days past the current date (for `net` Net Terms Type) or days after the last day of the current month (for `eom` Net Terms Type) that the invoice will become past due. For `manual` collection method, an additional 24 hours is added to ensure the customer has the entire last day to make payment before becoming past due. For example:  If an invoice is due `net 0`, it is due 'On Receipt' and will become past due 24 hours after it's created. If an invoice is due `net 30`, it will become past due at 31 days exactly. If an invoice is due `eom 30`, it will become past due 31 days from the last day of the current month.  For `automatic` collection method, the additional 24 hours is not added. For example, On-Receipt is due immediately, and `net 30` will become due exactly 30 days from invoice generation, at which point Recurly will attempt collection. When `eom` Net Terms Type is passed, the value for `Net Terms` is restricted to `0, 15, 30, 45, 60, or 90`.  For more information on how net terms work with `manual` collection visit our docs page (https://docs.recurly.com/docs/manual-payments#section-collection-terms) or visit (https://docs.recurly.com/docs/automatic-invoicing-terms#section-collection-terms) for information about net terms using `automatic` collection.
    */
  netTerms?: number | null;
  /**
    * Optionally supplied string that may be either `net` or `eom` (end-of-month). When `net`, an invoice becomes past due the specified number of `Net Terms` days from the current date. When `eom` an invoice becomes past due the specified number of `Net Terms` days from the last day of the current month. 
    */
  netTermsType?: string | null;
  /**
    * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
    */
  creditApplicationPolicyOverride?: CreditApplicationPolicy | null;
  /**
    * Terms and conditions to be put on the purchase invoice.
    */
  termsAndConditions?: string | null;
  /**
    * (Transaction Data, Card on File) - Options for flagging transactions as Customer or Merchant Initiated Unscheduled.
    */
  transaction?: object | null;
  /**
    * Customer notes
    */
  customerNotes?: string | null;
  /**
    * VAT reverse charge notes for cross border European tax settlement.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * Used by Vertex for tax calculations. Possible values are sale, rental, lease.
    */
  vertexTransactionType?: string | null;
  /**
    * Notes to be put on the credit invoice resulting from credits in the purchase, if any.
    */
  creditCustomerNotes?: string | null;
  /**
    * The default payment gateway identifier to be used for the purchase transaction.  This will also be applied as the default for any subscriptions included in the purchase request.
    */
  gatewayCode?: string | null;
  shipping?: ShippingPurchase | null;
  /**
    * A list of one time charges or credits to be created with the purchase.
    */
  lineItems?: LineItemCreate[] | null;
  /**
    * A list of subscriptions to be created with the purchase.
    */
  subscriptions?: SubscriptionPurchase[] | null;
  /**
    * A list of coupon_codes to be redeemed on the subscription or account during the purchase.
    */
  couponCodes?: string[] | null;
  /**
    * A gift card redemption code to be redeemed on the purchase invoice.
    */
  giftCardRedemptionCode?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;

}

export interface AccountPurchase {
  /**
    * Optional, but if present allows an existing account to be used and updated as part of the purchase.
    */
  id?: string | null;
  /**
    * The unique identifier of the account. This cannot be changed once the account is created.
    */
  code?: string | null;
  acquisition?: AccountAcquisitionUpdate | null;
  /**
    * A secondary value for the account.
    */
  username?: string | null;
  /**
    * The email address used for communicating with this customer. The customer will also use this email address to log into your hosted account management pages. This value does not need to be unique.
    */
  email?: string | null;
  /**
    * Used to determine the language and locale of emails sent on behalf of the merchant to the customer. The list of locales is restricted to those the merchant has enabled on the site.
    */
  preferredLocale?: string | null;
  /**
    * Used to determine the time zone of emails sent on behalf of the merchant to the customer. Must be a [supported IANA time zone name](https://docs.recurly.com/docs/email-time-zones-and-time-stamps#supported-api-iana-time-zone-names)
    */
  preferredTimeZone?: string | null;
  /**
    * Additional email address that should receive account correspondence. These should be separated only by commas. These CC emails will receive all emails that the `email` field also receives.
    */
  ccEmails?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  company?: string | null;
  /**
    * The VAT number of the account (to avoid having the VAT applied). This is only used for manually collected invoices.
    */
  vatNumber?: string | null;
  /**
    * The tax status of the account. `true` exempts tax on the account, `false` applies tax on the account.
    */
  taxExempt?: boolean | null;
  /**
    * The tax exemption certificate number for the account. If the merchant has an integration for the Vertex tax provider, this optional value will be sent in any tax calculation requests for the account.
    */
  exemptionCertificate?: string | null;
  /**
    * Unique ID to identify the business entity assigned to the account. Available when the `Multiple Business Entities` feature is enabled.
    */
  overrideBusinessEntityId?: string | null;
  /**
    * The account code of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountCode?: string | null;
  /**
    * The UUID of the parent account to be associated with this account. Passing an empty value removes any existing parent association from this account. If both `parent_account_code` and `parent_account_id` are passed, the non-blank value in `parent_account_id` will be used. Only one level of parent child relationship is allowed. You cannot assign a parent account that itself has a parent account.
    */
  parentAccountId?: string | null;
  /**
    * An enumerable describing the billing behavior of the account, specifically whether the account is self-paying or will rely on the parent account to pay.
    */
  billTo?: string | null;
  /**
    * An optional type designation for the payment gateway transaction created by this request. Supports 'moto' value, which is the acronym for mail order and telephone transactions.
    */
  transactionType?: string | null;
  /**
    * Unique ID to identify a dunning campaign. Used to specify if a non-default dunning campaign should be assigned to this account. For sites without multiple dunning campaigns enabled, the default dunning campaign will always be used.
    */
  dunningCampaignId?: string | null;
  /**
    * Unique ID to identify an invoice template.  Available when the site is on a Pro or Elite plan.  Used to specify which invoice template, if any, should be used to generate invoices for the account.
    */
  invoiceTemplateId?: string | null;
  address?: Address | null;
  billingInfo?: BillingInfoCreate | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * The Avalara AvaTax value that can be passed to identify the customer type for tax purposes. The range of values can be A - R (more info at Avalara). Value is case-sensitive.
    */
  entityUseCode?: string | null;
  /**
    * The preferred billing date for the account. This date will be used as the billing date for when activating new subscriptions on the account.
    */
  billDate?: Date | null;

}

export interface ShippingPurchase {
  /**
    * Assign a shipping address from the account's existing shipping addresses. If this and `address` are both present, `address` will take precedence.
    */
  addressId?: string | null;
  address?: ShippingAddressCreate | null;
  /**
    * A list of shipping fees to be created as charges with the purchase.
    */
  fees?: ShippingFeeCreate[] | null;

}

export interface ShippingFeeCreate {
  /**
    * The id of the shipping method used to deliver the purchase. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodId?: string | null;
  /**
    * The code of the shipping method used to deliver the purchase. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodCode?: string | null;
  /**
    * This is priced in the purchase's currency.
    */
  amount?: number | null;

}

export interface SubscriptionPurchase {
  /**
    * Plan code
    */
  planCode?: string | null;
  /**
    * Plan ID
    */
  planId?: string | null;
  /**
    * Override the unit amount of the subscription plan by setting this value. If not provided, the subscription will inherit the price from the subscription plan for the provided currency.
    */
  unitAmount?: number | null;
  /**
    * The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For requests, the code can also be used. Use prefix `code-`, e.g. `code-gold`.
    */
  priceSegmentId?: string | null;
  /**
    * Determines whether or not tax is included in the unit amount. The Tax Inclusive Pricing feature (separate from the Mixed Tax Pricing feature) must be enabled to use this flag.
    */
  taxInclusive?: boolean | null;
  /**
    * Optionally override the default quantity of 1.
    */
  quantity?: number | null;
  /**
    * Add-ons
    */
  addOns?: SubscriptionAddOnCreate[] | null;
  /**
    * The custom fields will only be altered when they are included in a request. Sending an empty array will not remove any existing values. To remove a field send the name with a null or empty value.
    */
  customFields?: CustomField[] | null;
  /**
    * Create a shipping address on the account and assign it to the subscription.
    */
  shipping?: SubscriptionShippingPurchase | null;
  /**
    * If set, overrides the default trial behavior for the subscription. When the current date time or a past date time is provided the subscription will begin with no trial phase (overriding any plan default trial). When a future date time is provided the subscription will begin with a trial phase ending at the specified date time.
    */
  trialEndsAt?: Date | null;
  /**
    * If set, the subscription will begin on this specified date. The subscription will apply the setup fee and trial period, unless the plan has no trial. Omit this field if the subscription should be started immediately.
    */
  startsAt?: Date | null;
  /**
    * If present, this sets the date the subscription's next billing period will start (`current_period_ends_at`). This can be used to align the subscription’s billing to a specific day of the month. The initial invoice will be prorated for the period between the subscription's activation date and the billing period end date. Subsequent periods will be based off the plan interval. For a subscription with a trial period, this will change when the trial expires.
    */
  nextBillDate?: Date | null;
  /**
    * The number of cycles/billing periods in a term. When `remaining_billing_cycles=0`, if `auto_renew=true` the subscription will renew and a new term will begin, otherwise the subscription will expire.
    */
  totalBillingCycles?: number | null;
  /**
    * If `auto_renew=true`, when a term completes, `total_billing_cycles` takes this value as the length of subsequent terms. Defaults to the plan's `total_billing_cycles`.
    */
  renewalBillingCycles?: number | null;
  /**
    * Whether the subscription renews at the end of its term.
    */
  autoRenew?: boolean | null;
  /**
    * Revenue schedule type
    */
  revenueScheduleType?: string | null;
  /**
    * The new set of ramp intervals for the subscription.
    */
  rampIntervals?: SubscriptionRampInterval[] | null;
  /**
    * Controls whether credit invoices are automatically applied to new invoices. The `mode` field determines the application behavior. When mode is `all`, the optional `allowed_origins` array can restrict which credit invoice origins are applied. 
    */
  creditApplicationPolicy?: CreditApplicationPolicy | null;
  /**
    * Specify custom notes to add or override Terms and Conditions. Custom notes will stay with a subscription on all renewals.
    */
  termsAndConditions?: string | null;
  /**
    * Specify custom notes to add or override Customer Notes. Custom notes will stay with a subscription on all renewals.
    */
  customerNotes?: string | null;
  /**
    * Specify custom notes to add or override VAT reverse charge notes. Custom notes will stay with a subscription on all renewals.
    */
  vatReverseChargeNotes?: string | null;
  /**
    * Optional field to be used only when needing to bypass the 60 second limit on creating subscriptions. Should only be used when creating subscriptions in bulk from the API.
    */
  bulk?: boolean | null;
  /**
    * Allows you to control how any resulting charges will be calculated and prorated.
    */
  prorationSettings?: SubscriptionCreateProrationSettings | null;

}

export interface SubscriptionShippingPurchase {
  /**
    * The id of the shipping method used to deliver the subscription. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodId?: string | null;
  /**
    * The code of the shipping method used to deliver the subscription. If `method_id` and `method_code` are both present, `method_id` will be used.
    */
  methodCode?: string | null;
  /**
    * Assigns the subscription's shipping cost. If this is greater than zero then a `method_id` or `method_code` is required.
    */
  amount?: number | null;
  /**
    * The expected date of the first delivery for the subscription.
    */
  expectedFirstDeliveryAt?: Date | null;

}

export interface DunningCampaignCreate {
  /**
    * Campaign name.
    */
  name?: string | null;
  /**
    * Campaign code.
    */
  code?: string | null;
  /**
    * Campaign description.
    */
  description?: string | null;
  /**
    * Dunning Cycle settings. One entry per collection method (`automatic`, `manual`, `trial`); each type may appear at most once.
    */
  dunningCycles?: DunningCycleCreate[] | null;

}

export interface DunningCycleCreate {
  /**
    * The type of invoice this cycle applies to.
    */
  type?: string | null;
  /**
    * Only meaningful on the `trial` cycle, where sending `false` removes it. Other cycle types cannot be deactivated.
    */
  active?: boolean | null;
  /**
    * Whether the dunning settings will be applied to manual trials. Only applies to trial cycles.
    */
  appliesToManualTrial?: boolean | null;
  /**
    * Whether the subscription(s) should be cancelled at the end of the dunning cycle.
    */
  expireSubscription?: boolean | null;
  /**
    * Whether the invoice should be failed at the end of the dunning cycle.
    */
  failInvoice?: boolean | null;
  /**
    * Whether or not to send an extra email immediately to customers whose initial payment attempt fails with either a hard decline or invalid billing info.
    */
  sendImmediatelyOnHardDecline?: boolean | null;
  /**
    * Number of days to extend external payment recovery. Only available when the site has external payment retries enabled.
    */
  externalPaymentRecoveryExtensionDays?: number | null;
  /**
    * Dunning intervals. Required unless `active` is `false`.
    */
  intervals?: DunningIntervalCreate[] | null;

}

export interface DunningIntervalCreate {
  /**
    * Number of days before sending the next email.
    */
  days?: number | null;
  /**
    * The id of the custom email template to assign to this interval, from `GET /dunning_campaigns/email_templates`. `null` uses the system default template for this interval.
    */
  emailTemplateId?: string | null;

}

export interface DunningCampaignUpdate {
  /**
    * Campaign name.
    */
  name?: string | null;
  /**
    * Campaign code.
    */
  code?: string | null;
  /**
    * Campaign description.
    */
  description?: string | null;
  /**
    * Set to `true` to make this the default campaign for accounts or plans without an assigned dunning campaign. Cannot be set on an inactive campaign, and cannot be unset directly—assign a different campaign as the default instead.
    */
  defaultCampaign?: boolean | null;
  /**
    * Dunning Cycle settings. One entry per collection method (`automatic`, `manual`, `trial`); each type may appear at most once. Each cycle write fully replaces that cycle's current settings version.
    */
  dunningCycles?: DunningCycleCreate[] | null;

}

export interface DunningCampaignsBulkUpdate {
  /**
    * List of `plan_codes` associated with the Plans for which the dunning campaign should be updated. Required unless `plan_ids` is present.
    */
  planCodes?: string[] | null;
  /**
    * List of `plan_ids` associated with the Plans for which the dunning campaign should be updated. Required unless `plan_codes` is present.
    */
  planIds?: string[] | null;

}

export interface GiftCardCreate {
  /**
    * The product code or SKU of the gift card product.
    */
  productCode?: string | null;
  /**
    * The amount of the gift card, which is the amount of the charge to the gifter account and the amount of credit that is applied to the recipient account upon successful redemption.
    */
  unitAmount?: number | null;
  /**
    * 3-letter ISO 4217 currency code.
    */
  currency?: string | null;
  /**
    * Set to `true` to bypass sending the purchase to your configured tax service. Defaults to `false`.
    */
  taxServiceOptOut?: boolean | null;
  /**
    * The delivery details for the gift card.
    */
  delivery?: GiftCardDeliveryCreate | null;
  /**
    * Block of account details for the gifter. This references an existing account_code.
    */
  gifterAccount?: AccountPurchase | null;

}

export interface GiftCardDeliveryCreate {
  /**
    * Whether the delivery method is email or postal service.
    */
  method?: string | null;
  /**
    * The email address of the recipient. Required if `method` is `email`.
    */
  emailAddress?: string | null;
  /**
    * When the gift card should be delivered to the recipient. If null, the gift card will be delivered immediately. If a datetime is provided, the delivery will be in an hourly window, rounding down. For example, 6:23 pm will be in the 6:00 pm hourly batch.
    */
  deliverAt?: Date | null;
  /**
    * The first name of the recipient.
    */
  firstName?: string | null;
  /**
    * The last name of the recipient.
    */
  lastName?: string | null;
  /**
    * Address information for the recipient. Required if `method` is `post`.
    */
  recipientAddress?: Address | null;
  /**
    * The name of the gifter for the purpose of a message displayed to the recipient.
    */
  gifterName?: string | null;
  /**
    * The personal message from the gifter to the recipient.
    */
  personalMessage?: string | null;

}

export interface GiftCardRedeem {
  /**
    * The account for the recipient of the gift card.
    */
  recipientAccount?: AccountReference | null;

}

export interface AccountReference {
  id?: string | null;
  code?: string | null;

}


export declare class Client {
  constructor(apiKey: string, options?: object);
  apiVersion(): string;
  /**
   * List sites
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_sites
   *
   * @example
   * const sites = client.listSites({ params: { limit: 200 } })
   * 
   * for await (const site of sites.each()) {
   *   console.log(site.subdomain)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<Site>} A list of sites.
   */
  listSites(options?: object): Pager<Site>;
  /**
   * Fetch a site
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_site
   *
   * @example
   * try {
   *   const site = await client.getSite(siteId)
   *   console.log('Fetched site: ', site)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} siteId - Site ID or subdomain. For ID no prefix is used e.g. `e28zov4fw0v2`. For subdomain use prefix `subdomain-`, e.g. `subdomain-recurly`.
   * @return {Promise<Site>} A site.
   */
  getSite(siteId: string): Promise<Site>;
  /**
   * List a site's accounts
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_accounts
   *
   * @example
   * const accounts = client.listAccounts({ params: { limit: 200 } })
   * 
   * for await (const account of accounts.each()) {
   *   console.log(account.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.email - Filter for accounts with this exact email address. A blank value will return accounts with both `null` and `""` email addresses. Note that multiple accounts can share one email address.
   * @param {boolean} options.params.subscriber - Filter for accounts with or without a subscription in the `active`,
   *   `canceled`, or `future` state.
   *   
   * @param {string} options.params.pastDue - Filter for accounts with an invoice in the `past_due` state.
   * @return {Pager<Account>} A list of the site's accounts.
   */
  listAccounts(options?: object): Pager<Account>;
  /**
   * Create an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_account
   *
   * @example
   * try {
   *   const accountCreate = {
   *     code: accountCode,
   *     firstName: 'Benjamin',
   *     lastName: 'Du Monde',
   *     preferredTimeZone: 'America/Chicago',
   *     address: {
   *       street1: '900 Camp St',
   *       city: 'New Orleans',
   *       region: 'LA',
   *       postalCode: '70115',
   *       country: 'US'
   *     }
   *   }
   *   const account = await client.createAccount(accountCreate)
   *   console.log('Created Account: ', account.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {AccountCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AccountCreate}
   * @return {Promise<Account>} An account.
   */
  createAccount(body: AccountCreate): Promise<Account>;
  /**
   * Fetch an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_account
   *
   * @example
   * try {
   *   const account = await client.getAccount(accountId)
   *   console.log('Fetched account: ', account.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<Account>} An account.
   */
  getAccount(accountId: string): Promise<Account>;
  /**
   * Update an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_account
   *
   * @example
   * try {
   *   const accountUpdate = {
   *     firstName: 'Aaron',
   *     lastName: 'Du Monde'
   *   }
   *   const account = await client.updateAccount(accountId, accountUpdate)
   *   console.log('Updated account: ', account)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {AccountUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AccountUpdate}
   * @return {Promise<Account>} An account.
   */
  updateAccount(accountId: string, body: AccountUpdate): Promise<Account>;
  /**
   * Deactivate an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_account
   *
   * @example
   * try {
   *   const account = await client.deactivateAccount(accountId)
   *   console.log('Deleted account: ', account.code)
   * } catch (err) {
   *   if (err && err.type === 'not-found') {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   }
   *   // If we don't know what to do with the err, we should
   *   // probably re-raise and let our web framework and logger handle it
   *   throw err
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {boolean} options.params.redact - Permanently removes all personally identifiable information (PII) from this account after it has been deactivated, to fulfill a data subject's right to erasure under GDPR and similar privacy regulations (e.g. CCPA). Cannot be undone.
   * @return {Promise<Account>} An account.
   */
  deactivateAccount(accountId: string, options?: object): Promise<Account>;
  /**
   * Redact an account (GDPR Right to Erasure)
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/redact_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<Account>} Account has been accepted for redaction and will be processed asynchronously.
   */
  redactAccount(accountId: string): Promise<Account>;
  /**
   * Fetch an account's acquisition data
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_account_acquisition
   *
   * @example
   * try {
   *   const acquisition = await client.getAccountAcquisition(accountId)
   *   console.log('Fetched account acquisition: ', acquisition.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<AccountAcquisition>} An account's acquisition data.
   */
  getAccountAcquisition(accountId: string): Promise<AccountAcquisition>;
  /**
   * Update an account's acquisition data
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_account_acquisition
   *
   * @example
   * try {
   *   const acquisitionUpdate = {
   *     campaign: "big-event-campaign",
   *     channel: "social_media",
   *     subchannel: "twitter"
   *   }
   *   const accountAcquisition = await client.updateAccountAcquisition(accountId, acquisitionUpdate)
   *   console.log('Edited Account Acquisition: ', accountAcquisition)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {AccountAcquisitionUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AccountAcquisitionUpdate}
   * @return {Promise<AccountAcquisition>} An account's updated acquisition data.
   */
  updateAccountAcquisition(accountId: string, body: AccountAcquisitionUpdate): Promise<AccountAcquisition>;
  /**
   * Remove an account's acquisition data
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_account_acquisition
   *
   * @example
   * try {
   *   await client.removeAccountAcquisition(accountId)
   *   console.log('Removed account acquisition from account: ', accountId)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<Empty>} Acquisition data was succesfully deleted.
   */
  removeAccountAcquisition(accountId: string): Promise<Empty>;
  /**
   * Reactivate an inactive account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/reactivate_account
   *
   * @example
   * try {
   *   const account = await client.reactivateAccount(accountId)
   *   console.log('Reactivated account: ', account.code)
   * } catch (err) {
   *   if (err && err.type === 'not_found') {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   }
   *   // If we don't know what to do with the err, we should
   *   // probably re-raise and let our web framework and logger handle it
   *   throw err
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<Account>} An account.
   */
  reactivateAccount(accountId: string): Promise<Account>;
  /**
   * Fetch an account's balance and past due status
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_account_balance
   *
   * @example
   * try {
   *   const balance = await client.getAccountBalance(accountId)
   *   console.log('Fetched account balance: ', balance.balances)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<AccountBalance>} An account's balance.
   */
  getAccountBalance(accountId: string): Promise<AccountBalance>;
  /**
   * Fetch an account's billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_billing_info
   *
   * @example
   * try {
   *   const billingInfo = await client.getBillingInfo(accountId)
   *   console.log('Fetched Billing Info: ', billingInfo.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<BillingInfo>} An account's billing information.
   */
  getBillingInfo(accountId: string): Promise<BillingInfo>;
  /**
   * Set an account's billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_billing_info
   *
   * @example
   * try {
   *   const billingInfoUpdate = {
   *     firstName: 'Aaron',
   *     lastName: 'Du Monde',
   *   }
   *   const billingInfo = await client.updateBillingInfo(accountId, billingInfoUpdate)
   *   console.log('Updated billing info: ', billingInfo.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {BillingInfoCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoCreate}
   * @return {Promise<BillingInfo>} Updated billing information.
   */
  updateBillingInfo(accountId: string, body: BillingInfoCreate): Promise<BillingInfo>;
  /**
   * Remove an account's billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_billing_info
   *
   * @example
   * try {
   *   client.removeBillingInfo(accountId)
   *   console.log('Removed billing info from account: ', accountId)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<Empty>} Billing information deleted
   */
  removeBillingInfo(accountId: string): Promise<Empty>;
  /**
   * Verify an account's credit card billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/verify_billing_info
   *
   * @example
   * try {
   *   const transaction = await client.verifyBillingInfo(accountId)
   *   console.log('Fetched Transaction: ', transaction.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {BillingInfoVerify} options.body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoVerify}
   * @return {Promise<Transaction>} Transaction information from verify.
   */
  verifyBillingInfo(accountId: string, options?: object): Promise<Transaction>;
  /**
   * Verify an account's credit card billing cvv
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/verify_billing_info_cvv
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {BillingInfoVerifyCVV} body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoVerifyCVV}
   * @return {Promise<Transaction>} Transaction information from verify.
   */
  verifyBillingInfoCvv(accountId: string, body: BillingInfoVerifyCVV): Promise<Transaction>;
  /**
   * Get the list of billing information associated with an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_billing_infos
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<BillingInfo>} A list of the the billing information for an account's
   */
  listBillingInfos(accountId: string, options?: object): Pager<BillingInfo>;
  /**
   * Add new billing information on an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_billing_info
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {BillingInfoCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoCreate}
   * @return {Promise<BillingInfo>} Updated billing information.
   */
  createBillingInfo(accountId: string, body: BillingInfoCreate): Promise<BillingInfo>;
  /**
   * Fetch a billing info
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_a_billing_info
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} billingInfoId - Billing Info ID. Can ONLY be used for sites utilizing the Wallet feature.
   * @return {Promise<BillingInfo>} A billing info.
   */
  getABillingInfo(accountId: string, billingInfoId: string): Promise<BillingInfo>;
  /**
   * Update an account's billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_a_billing_info
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} billingInfoId - Billing Info ID. Can ONLY be used for sites utilizing the Wallet feature.
   * @param {BillingInfoCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoCreate}
   * @return {Promise<BillingInfo>} Updated billing information.
   */
  updateABillingInfo(accountId: string, billingInfoId: string, body: BillingInfoCreate): Promise<BillingInfo>;
  /**
   * Remove an account's billing information
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_a_billing_info
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} billingInfoId - Billing Info ID. Can ONLY be used for sites utilizing the Wallet feature.
   * @return {Promise<Empty>} Billing information deleted
   */
  removeABillingInfo(accountId: string, billingInfoId: string): Promise<Empty>;
  /**
   * Verify a billing information's credit card
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/verify_billing_infos
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} billingInfoId - Billing Info ID. Can ONLY be used for sites utilizing the Wallet feature.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {BillingInfoVerify} options.body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoVerify}
   * @return {Promise<Transaction>} Transaction information from verify.
   */
  verifyBillingInfos(accountId: string, billingInfoId: string, options?: object): Promise<Transaction>;
  /**
   * Verify a billing information's credit card cvv
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/verify_billing_infos_cvv
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} billingInfoId - Billing Info ID. Can ONLY be used for sites utilizing the Wallet feature.
   * @param {BillingInfoVerifyCVV} body - The object representing the JSON request to send to the server. It should conform to the schema of {BillingInfoVerifyCVV}
   * @return {Promise<Transaction>} Transaction information from verify.
   */
  verifyBillingInfosCvv(accountId: string, billingInfoId: string, body: BillingInfoVerifyCVV): Promise<Transaction>;
  /**
   * List the coupon redemptions for an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_coupon_redemptions
   *
   * @example
   * const redemptions = client.listAccountCouponRedemptions(accountId, { params: { limit: 200 } })
   * 
   * for await (const redemption of redemptions.each()) {
   *   console.log(redemption.id)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<CouponRedemption>} A list of the the coupon redemptions on an account.
   */
  listAccountCouponRedemptions(accountId: string, options?: object): Pager<CouponRedemption>;
  /**
   * List the coupon redemptions that are active on an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_active_coupon_redemptions
   *
   * @example
   * const redemptions = await client.listActiveCouponRedemptions(accountId, { params: { limit: 200 } })
   * 
   * for await (const redemption of redemptions.each()) {
   *   console.log('Fetched coupon redemption: ', redemption.id)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Pager<CouponRedemption>} Active coupon redemptions on an account.
   */
  listActiveCouponRedemptions(accountId: string, options?: object): Pager<CouponRedemption>;
  /**
   * Generate an active coupon redemption on an account or subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_coupon_redemption
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {CouponRedemptionCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponRedemptionCreate}
   * @return {Promise<CouponRedemption>} Returns the new coupon redemption.
   */
  createCouponRedemption(accountId: string, body: CouponRedemptionCreate): Promise<CouponRedemption>;
  /**
   * Delete the active coupon redemption from an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_coupon_redemption
   *
   * @example
   * try {
   *   const redemption = await client.removeCouponRedemption(accountId)
   *   console.log('Removed coupon redemption: ', redemption.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<CouponRedemption>} Coupon redemption deleted.
   */
  removeCouponRedemption(accountId: string): Promise<CouponRedemption>;
  /**
   * Show the coupon redemption
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_coupon_redemption
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} couponRedemptionId - Coupon Redemption ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<CouponRedemption>} A coupon redemption.
   */
  getCouponRedemption(accountId: string, couponRedemptionId: string): Promise<CouponRedemption>;
  /**
   * Delete the coupon redemption
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_coupon_redemption_by_id
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} couponRedemptionId - Coupon Redemption ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<CouponRedemption>} Coupon redemption deleted.
   */
  removeCouponRedemptionById(accountId: string, couponRedemptionId: string): Promise<CouponRedemption>;
  /**
   * List an account's credit payments
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_credit_payments
   *
   * @example
   * const payments = client.listAccountCreditPayments(accountId, { params: { limit: 200 } })
   * 
   * for await (const payment of payments.each()) {
   *   console.log(payment.uuid)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<CreditPayment>} A list of the account's credit payments.
   */
  listAccountCreditPayments(accountId: string, options?: object): Pager<CreditPayment>;
  /**
   * List external accounts for an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_external_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Pager<ExternalAccount>} A list of external accounts on an account.
   */
  listAccountExternalAccount(accountId: string, options?: object): Pager<ExternalAccount>;
  /**
   * Create an external account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_account_external_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {ExternalAccountCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalAccountCreate}
   * @return {Promise<ExternalAccount>} A representation of the created external_account.
   */
  createAccountExternalAccount(accountId: string, body: ExternalAccountCreate): Promise<ExternalAccount>;
  /**
   * Get an external account for an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_account_external_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} externalAccountId - External account ID, e.g. `s28zov4fw0cb`.
   * @return {Promise<ExternalAccount>} A external account on an account.
   */
  getAccountExternalAccount(accountId: string, externalAccountId: string): Promise<ExternalAccount>;
  /**
   * Update an external account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_account_external_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} externalAccountId - External account ID, e.g. `s28zov4fw0cb`.
   * @param {ExternalAccountUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalAccountUpdate}
   * @return {Promise<ExternalAccount>} A representation of the updated external_account.
   */
  updateAccountExternalAccount(accountId: string, externalAccountId: string, body: ExternalAccountUpdate): Promise<ExternalAccount>;
  /**
   * Delete an external account for an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/delete_account_external_account
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} externalAccountId - External account ID, e.g. `s28zov4fw0cb`.
   * @return {Promise<ExternalAccount>} Successful Delete
   */
  deleteAccountExternalAccount(accountId: string, externalAccountId: string): Promise<ExternalAccount>;
  /**
   * List the external invoices on an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_external_invoices
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @return {Pager<ExternalInvoice>} A list of the the external_invoices on an account.
   */
  listAccountExternalInvoices(accountId: string, options?: object): Pager<ExternalInvoice>;
  /**
   * List an account's invoices
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_invoices
   *
   * @example
   * const invoices = client.listAccountInvoices(accountId, { params: { limit: 200 } })
   * 
   * for await (const invoice of invoices.each()) {
   *   console.log(invoice.number)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.state - Invoice state.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type when:
   *   - `type=charge`, only charge invoices will be returned.
   *   - `type=credit`, only credit invoices will be returned.
   *   - `type=non-legacy`, only charge and credit invoices will be returned.
   *   - `type=legacy`, only legacy invoices will be returned.
   *   
   * @return {Pager<Invoice>} A list of the account's invoices.
   */
  listAccountInvoices(accountId: string, options?: object): Pager<Invoice>;
  /**
   * Create an invoice for pending line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_invoice
   *
   * @example
   * try {
   *   let invoiceCreate = {
   *     currency: 'USD',
   *     collectionMethod: 'automatic'
   *   }
   *   let invoiceCollection = await client.createInvoice(accountId, invoiceCreate)
   *   console.log('Created Invoice')
   *   console.log('Charge Invoice: ', invoiceCollection.chargeInvoice)
   *   console.log('Credit Invoices: ', invoiceCollection.creditInvoices)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {InvoiceCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {InvoiceCreate}
   * @return {Promise<InvoiceCollection>} Returns the new invoices.
   */
  createInvoice(accountId: string, body: InvoiceCreate): Promise<InvoiceCollection>;
  /**
   * Preview new invoice for pending line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/preview_invoice
   *
   * @example
   * try {
   *   const collection = await client.previewInvoice(accountId, {
   *     currency: "USD",
   *     collectionMethod: "automatic"
   *   })
   *   console.log(`Previewed invoice due at ${collection.chargeInvoice.dueAt}`)
   *   console.log(collection.chargeInvoice)
   *   console.log(collection.creditInvoices)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {InvoiceCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {InvoiceCreate}
   * @return {Promise<InvoiceCollection>} Returns the invoice previews.
   */
  previewInvoice(accountId: string, body: InvoiceCreate): Promise<InvoiceCollection>;
  /**
   * List an account's line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_line_items
   *
   * @example
   * const lineItems = client.listAccountLineItems(accountId, { params: { limit: 200 } })
   * 
   * for await (const lineItem of lineItems.each()) {
   *   console.log(lineItem.id)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.original - Filter by original field.
   * @param {string} options.params.state - Filter by state field.
   * @param {string} options.params.type - Filter by type field.
   * @return {Pager<LineItem>} A list of the account's line items.
   */
  listAccountLineItems(accountId: string, options?: object): Pager<LineItem>;
  /**
   * Create a new line item for the account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_line_item
   *
   * @example
   * try {
   *   let lineItemReq = {
   *     currency: 'USD',
   *     unitAmount: 1000,
   *     type: 'charge' // choose "credit" for a credit
   *   }
   *   let lineItem = await client.createLineItem(accountId, lineItemReq)
   *   console.log('Created Line Item: ', lineItem.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {LineItemCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {LineItemCreate}
   * @return {Promise<LineItem>} Returns the new line item.
   */
  createLineItem(accountId: string, body: LineItemCreate): Promise<LineItem>;
  /**
   * List an account's notes
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_notes
   *
   * @example
   * const notes = client.listAccountNotes(accountId, { params: { limit: 200 } })
   * 
   * for await (const note of notes.each()) {
   *   console.log(note.message)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @return {Pager<AccountNote>} A list of an account's notes.
   */
  listAccountNotes(accountId: string, options?: object): Pager<AccountNote>;
  /**
   * Create an account note
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_account_note
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {AccountNoteCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AccountNoteCreate}
   * @return {Promise<AccountNote>} An account note.
   */
  createAccountNote(accountId: string, body: AccountNoteCreate): Promise<AccountNote>;
  /**
   * Fetch an account note
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_account_note
   *
   * @example
   * try {
   *   console.log(accountId)
   *   const note = await client.getAccountNote(accountId, accountNoteId)
   *   console.log('Fetched account note: ', note.message)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} accountNoteId - Account Note ID.
   * @return {Promise<AccountNote>} An account note.
   */
  getAccountNote(accountId: string, accountNoteId: string): Promise<AccountNote>;
  /**
   * Delete an account note
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_account_note
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} accountNoteId - Account Note ID.
   * @return {Promise<Empty>} Account note deleted.
   */
  removeAccountNote(accountId: string, accountNoteId: string): Promise<Empty>;
  /**
   * Fetch a list of an account's shipping addresses
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_shipping_addresses
   *
   * @example
   * const addresses = client.listShippingAddresses(accountId, { params: { limit: 200 } })
   * 
   * for await (const address of addresses.each()) {
   *   console.log(address.street1)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<ShippingAddress>} A list of an account's shipping addresses.
   */
  listShippingAddresses(accountId: string, options?: object): Pager<ShippingAddress>;
  /**
   * Create a new shipping address for the account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_shipping_address
   *
   * @example
   * try {
   *   const shippingAddressCreate = {
   *     firstName: 'Aaron',
   *     lastName: 'Du Monde',
   *     street1: '900 Camp St.',
   *     city: 'New Orleans',
   *     region: 'LA',
   *     postalCode: '70115',
   *     country: 'US'
   *   }
   *   const address = await client.createShippingAddress(accountId, shippingAddressCreate)
   *   console.log('Created shipping address: ', address.street1)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {ShippingAddressCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ShippingAddressCreate}
   * @return {Promise<ShippingAddress>} Returns the new shipping address.
   */
  createShippingAddress(accountId: string, body: ShippingAddressCreate): Promise<ShippingAddress>;
  /**
   * Fetch an account's shipping address
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_shipping_address
   *
   * @example
   * try {
   *   const address = await client.getShippingAddress(accountId, shippingAddressId)
   *   console.log('Fetched shipping address: ', address.street1)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} shippingAddressId - Shipping Address ID.
   * @return {Promise<ShippingAddress>} A shipping address.
   */
  getShippingAddress(accountId: string, shippingAddressId: string): Promise<ShippingAddress>;
  /**
   * Update an account's shipping address
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_shipping_address
   *
   * @example
   * try {
   *   const shadUpdate = {
   *     firstName: "Benjamin",
   *     lastName: "Du Monde"
   *   }
   *   const address = await client.updateShippingAddress(accountId, shippingAddressId, shadUpdate)
   *   console.log('Updated shipping address: ', address.street1)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} shippingAddressId - Shipping Address ID.
   * @param {ShippingAddressUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ShippingAddressUpdate}
   * @return {Promise<ShippingAddress>} The updated shipping address.
   */
  updateShippingAddress(accountId: string, shippingAddressId: string, body: ShippingAddressUpdate): Promise<ShippingAddress>;
  /**
   * Remove an account's shipping address
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_shipping_address
   *
   * @example
   * try {
   *   await client.removeShippingAddress(accountId, shippingAddress.id)
   *   console.log('Removed shipping address: ', shippingAddress.street1)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {string} shippingAddressId - Shipping Address ID.
   * @return {Promise<Empty>} Shipping address deleted.
   */
  removeShippingAddress(accountId: string, shippingAddressId: string): Promise<Empty>;
  /**
   * List an account's subscriptions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_subscriptions
   *
   * @example
   * const subscriptions = client.listAccountSubscriptions(accountId, { params: { limit: 200 } })
   * 
   * for await (const subscription of subscriptions.each()) {
   *   console.log(subscription.uuid)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   *   
   *   - When `state=active`, `state=canceled`, `state=expired`, or `state=future`, subscriptions with states that match the query and only those subscriptions will be returned.
   *   - When `state=in_trial`, only subscriptions that have a trial_started_at date earlier than now and a trial_ends_at date later than now will be returned.
   *   - When `state=live`, only subscriptions that are in an active, canceled, or future state or are in trial will be returned.
   *   
   * @return {Pager<Subscription>} A list of the account's subscriptions.
   */
  listAccountSubscriptions(accountId: string, options?: object): Pager<Subscription>;
  /**
   * List an account's transactions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_transactions
   *
   * @example
   * const transactions = client.listAccountTransactions(accountId, { params: { limit: 200 } })
   * 
   * for await (const transaction of transactions.each()) {
   *   console.log(transaction.uuid)
   * }
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type field. The value `payment` will return both `purchase` and `capture` transactions.
   * @param {string} options.params.success - Filter by success field.
   * @return {Pager<Transaction>} A list of the account's transactions.
   */
  listAccountTransactions(accountId: string, options?: object): Pager<Transaction>;
  /**
   * List an account's child accounts
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_child_accounts
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.email - Filter for accounts with this exact email address. A blank value will return accounts with both `null` and `""` email addresses. Note that multiple accounts can share one email address.
   * @param {boolean} options.params.subscriber - Filter for accounts with or without a subscription in the `active`,
   *   `canceled`, or `future` state.
   *   
   * @param {string} options.params.pastDue - Filter for accounts with an invoice in the `past_due` state.
   * @return {Pager<Account>} A list of an account's child accounts.
   */
  listChildAccounts(accountId: string, options?: object): Pager<Account>;
  /**
   * List a site's account acquisition data
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_acquisition
   *
   * @example
   * const acquisitions = client.listAccountAcquisition({ params: { limit: 200 } })
   * 
   * for await (const acquisition of acquisitions.each()) {
   *   console.log(acquisition.id)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<AccountAcquisition>} A list of the site's account acquisition data.
   */
  listAccountAcquisition(options?: object): Pager<AccountAcquisition>;
  /**
   * List a site's coupons
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_coupons
   *
   * @example
   * const coupons = client.listCoupons({ params: { limit: 200 } })
   * 
   * for await (const coupon of coupons.each()) {
   *   console.log(coupon.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<Coupon>} A list of the site's coupons.
   */
  listCoupons(options?: object): Pager<Coupon>;
  /**
   * Create a new coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_coupon
   *
   * @example
   * try {
   *   const couponCreate = {
   *     name: "Promotional Coupon",
   *     code: couponCode,
   *     discount_type: "fixed",
   *     currencies: [{"currency": "USD", "discount": 10}],
   *   }
   *   const coupon = await client.createCoupon(couponCreate)
   *   console.log('Created coupon: ', coupon.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {CouponCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponCreate}
   * @return {Promise<Coupon>} A new coupon.
   */
  createCoupon(body: CouponCreate): Promise<Coupon>;
  /**
   * Fetch a coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_coupon
   *
   * @example
   * try {
   *   const coupon = await client.getCoupon(couponId)
   *   console.log('Fetched coupon: ', coupon.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @return {Promise<Coupon>} A coupon.
   */
  getCoupon(couponId: string): Promise<Coupon>;
  /**
   * Update an active coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_coupon
   *
   * @example
   * try {
   *   const couponUpdate = {
   *     name: "New Coupon Name"
   *   }
   *   const coupon = await client.updateCoupon(couponId, couponUpdate)
   *   console.log('Updated coupon: ', coupon)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @param {CouponUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponUpdate}
   * @return {Promise<Coupon>} The updated coupon.
   */
  updateCoupon(couponId: string, body: CouponUpdate): Promise<Coupon>;
  /**
   * Expire a coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_coupon
   *
   * @example
   * try {
   *   const coupon = await client.deactivateCoupon(couponId)
   *   console.log('Deactivated coupon: ', coupon.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @return {Promise<Coupon>} The expired Coupon
   */
  deactivateCoupon(couponId: string): Promise<Coupon>;
  /**
   * Generate unique coupon codes
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/generate_unique_coupon_codes
   *
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @param {CouponBulkCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponBulkCreate}
   * @return {Promise<UniqueCouponCodeParams>} A set of parameters that can be passed to the `list_unique_coupon_codes`
endpoint to obtain only the newly generated `UniqueCouponCodes`.

   */
  generateUniqueCouponCodes(couponId: string, body: CouponBulkCreate): Promise<UniqueCouponCodeParams>;
  /**
   * Generate unique coupon codes synchronously
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/generate_unique_coupon_codes_sync
   *
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @param {CouponBulkCreateSync} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponBulkCreateSync}
   * @return {Promise<UniqueCouponCodeGenerationResponse>} The newly generated unique coupon codes.
   */
  generateUniqueCouponCodesSync(couponId: string, body: CouponBulkCreateSync): Promise<UniqueCouponCodeGenerationResponse>;
  /**
   * Restore an inactive coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/restore_coupon
   *
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @param {CouponUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {CouponUpdate}
   * @return {Promise<Coupon>} The restored coupon.
   */
  restoreCoupon(couponId: string, body: CouponUpdate): Promise<Coupon>;
  /**
   * List unique coupon codes associated with a bulk coupon
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_unique_coupon_codes
   *
   * 
   * @param {string} couponId - Coupon ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-10off`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.redeemed - Filter unique coupon codes by redemption status. `true` for redeemed, `false` for not redeemed.
   * @return {Pager<UniqueCouponCode>} A list of unique coupon codes that were generated
   */
  listUniqueCouponCodes(couponId: string, options?: object): Pager<UniqueCouponCode>;
  /**
   * List a site's credit payments
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_credit_payments
   *
   * @example
   * const payments = client.listCreditPayments({ params: { limit: 200 } })
   * 
   * for await (const payment of payments.each()) {
   *   console.log(payment.uuid)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<CreditPayment>} A list of the site's credit payments.
   */
  listCreditPayments(options?: object): Pager<CreditPayment>;
  /**
   * Fetch a credit payment
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_credit_payment
   *
   * 
   * @param {string} creditPaymentId - Credit Payment ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<CreditPayment>} A credit payment.
   */
  getCreditPayment(creditPaymentId: string): Promise<CreditPayment>;
  /**
   * List a site's custom field definitions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_custom_field_definitions
   *
   * @example
   * const definitions = client.listCustomFieldDefinitions({ params: { limit: 200 } })
   * 
   * for await (const definition of definitions.each()) {
   *   console.log(definition.displayName)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.relatedType - Filter by related type.
   * @return {Pager<CustomFieldDefinition>} A list of the site's custom field definitions.
   */
  listCustomFieldDefinitions(options?: object): Pager<CustomFieldDefinition>;
  /**
   * Fetch an custom field definition
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_custom_field_definition
   *
   * @example
   * try {
   *   const definition = await client.getCustomFieldDefinition(definitionId)
   *   console.log('Fetched custom field definition: ', definition.displayName)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} customFieldDefinitionId - Custom Field Definition ID
   * @return {Promise<CustomFieldDefinition>} A custom field definition.
   */
  getCustomFieldDefinition(customFieldDefinitionId: string): Promise<CustomFieldDefinition>;
  /**
   * Create a new general ledger account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_general_ledger_account
   *
   * 
   * @param {GeneralLedgerAccountCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {GeneralLedgerAccountCreate}
   * @return {Promise<GeneralLedgerAccount>} A new general ledger account.
   */
  createGeneralLedgerAccount(body: GeneralLedgerAccountCreate): Promise<GeneralLedgerAccount>;
  /**
   * List a site's general ledger accounts
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_general_ledger_accounts
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {string} options.params.accountType - General Ledger Account type by which to filter the response.
   * @return {Pager<GeneralLedgerAccount>} A list of the site's general ledger accounts.
   */
  listGeneralLedgerAccounts(options?: object): Pager<GeneralLedgerAccount>;
  /**
   * Fetch a general ledger account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_general_ledger_account
   *
   * 
   * @param {string} generalLedgerAccountId - General Ledger Account ID
   * @return {Promise<GeneralLedgerAccount>} A general ledger account.
   */
  getGeneralLedgerAccount(generalLedgerAccountId: string): Promise<GeneralLedgerAccount>;
  /**
   * Update a general ledger account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_general_ledger_account
   *
   * 
   * @param {string} generalLedgerAccountId - General Ledger Account ID
   * @param {GeneralLedgerAccountUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {GeneralLedgerAccountUpdate}
   * @return {Promise<GeneralLedgerAccount>} The updated general ledger account.
   */
  updateGeneralLedgerAccount(generalLedgerAccountId: string, body: GeneralLedgerAccountUpdate): Promise<GeneralLedgerAccount>;
  /**
   * Get a single Performance Obligation.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_performance_obligation
   *
   * 
   * @param {string} performanceObligationId - Performance Obligation id.
   * @return {Promise<PerformanceObligation>} A single Performance Obligation.
   */
  getPerformanceObligation(performanceObligationId: string): Promise<PerformanceObligation>;
  /**
   * Get a site's Performance Obligations
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_performance_obligations
   *
   * 
   * @return {Pager<PerformanceObligation>} A list of Performance Obligations.
   */
  getPerformanceObligations(options?: object): Pager<PerformanceObligation>;
  /**
   * List an invoice template's associated accounts
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_invoice_template_accounts
   *
   * 
   * @param {string} invoiceTemplateId - Invoice template ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.email - Filter for accounts with this exact email address. A blank value will return accounts with both `null` and `""` email addresses. Note that multiple accounts can share one email address.
   * @param {boolean} options.params.subscriber - Filter for accounts with or without a subscription in the `active`,
   *   `canceled`, or `future` state.
   *   
   * @param {string} options.params.pastDue - Filter for accounts with an invoice in the `past_due` state.
   * @return {Pager<Account>} A list of an invoice template's associated accounts.
   */
  listInvoiceTemplateAccounts(invoiceTemplateId: string, options?: object): Pager<Account>;
  /**
   * List a site's items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_items
   *
   * @example
   * const items = client.listItems({ params: { limit: 200 } })
   * 
   * for await (const item of items.each()) {
   *   console.log(item.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<Item>} A list of the site's items.
   */
  listItems(options?: object): Pager<Item>;
  /**
   * Create a new item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_item
   *
   * @example
   * try {
   *   const itemCreate = {
   *     code: itemCode,
   *     name: "Item Name",
   *     description: "Item Description",
   *     external_sku: "a35JE-44",
   *     accounting_code: "item-code-127",
   *     revenue_schedule_type: "at_range_end",
   *     custom_fields: [{
   *       name: "custom-field-1",
   *       value: "Custom Field 1 value"
   *     }]
   *   }
   *   const item = await client.createItem(itemCreate)
   *   console.log('Created Item: ', item.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {ItemCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ItemCreate}
   * @return {Promise<Item>} A new item.
   */
  createItem(body: ItemCreate): Promise<Item>;
  /**
   * Fetch an item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_item
   *
   * @example
   * try {
   *   const item = await client.getItem(itemId)
   *   console.log('Fetched item: ', item.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} itemId - Item ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-red`.
   * @return {Promise<Item>} An item.
   */
  getItem(itemId: string): Promise<Item>;
  /**
   * Update an active item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_item
   *
   * @example
   * try {
   *   const itemUpdate = {
   *     name: 'New Item Name',
   *     description: 'New Item Description'
   *   }
   *   const item = await client.updateItem(itemId, itemUpdate)
   *   console.log('Updated item: ', item)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} itemId - Item ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-red`.
   * @param {ItemUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ItemUpdate}
   * @return {Promise<Item>} The updated item.
   */
  updateItem(itemId: string, body: ItemUpdate): Promise<Item>;
  /**
   * Deactivate an item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_item
   *
   * @example
   * try {
   *   const item = await client.deactivateItem(itemId)
   *   console.log('Deleted item: ', item.code)
   * } catch (err) {
   *   if (err && err.type === 'not-found') {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   }
   *   // If we don't know what to do with the err, we should
   *   // probably re-raise and let our web framework and logger handle it
   *   throw err
   * }
   * 
   * @param {string} itemId - Item ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-red`.
   * @return {Promise<Item>} An item.
   */
  deactivateItem(itemId: string): Promise<Item>;
  /**
   * Reactivate an inactive item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/reactivate_item
   *
   * @example
   * try {
   *   const item = await client.reactivateItem(itemId)
   *   console.log('Reactivated item: ', item.code)
   * } catch (err) {
   *   if (err && err.type === 'not_found') {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   }
   *   // If we don't know what to do with the err, we should
   *   // probably re-raise and let our web framework and logger handle it
   *   throw err
   * }
   * 
   * @param {string} itemId - Item ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-red`.
   * @return {Promise<Item>} An item.
   */
  reactivateItem(itemId: string): Promise<Item>;
  /**
   * List a site's measured units
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_measured_unit
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<MeasuredUnit>} A list of the site's measured units.
   */
  listMeasuredUnit(options?: object): Pager<MeasuredUnit>;
  /**
   * Create a new measured unit
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_measured_unit
   *
   * 
   * @param {MeasuredUnitCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {MeasuredUnitCreate}
   * @return {Promise<MeasuredUnit>} A new measured unit.
   */
  createMeasuredUnit(body: MeasuredUnitCreate): Promise<MeasuredUnit>;
  /**
   * Fetch a measured unit
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_measured_unit
   *
   * 
   * @param {string} measuredUnitId - Measured unit ID or name. For ID no prefix is used e.g. `e28zov4fw0v2`. For name use prefix `name-`, e.g. `name-Storage`.
   * @return {Promise<MeasuredUnit>} An item.
   */
  getMeasuredUnit(measuredUnitId: string): Promise<MeasuredUnit>;
  /**
   * Update a measured unit
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_measured_unit
   *
   * 
   * @param {string} measuredUnitId - Measured unit ID or name. For ID no prefix is used e.g. `e28zov4fw0v2`. For name use prefix `name-`, e.g. `name-Storage`.
   * @param {MeasuredUnitUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {MeasuredUnitUpdate}
   * @return {Promise<MeasuredUnit>} The updated measured_unit.
   */
  updateMeasuredUnit(measuredUnitId: string, body: MeasuredUnitUpdate): Promise<MeasuredUnit>;
  /**
   * Remove a measured unit
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_measured_unit
   *
   * 
   * @param {string} measuredUnitId - Measured unit ID or name. For ID no prefix is used e.g. `e28zov4fw0v2`. For name use prefix `name-`, e.g. `name-Storage`.
   * @return {Promise<MeasuredUnit>} A measured unit.
   */
  removeMeasuredUnit(measuredUnitId: string): Promise<MeasuredUnit>;
  /**
   * List a site's external products
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_products
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<ExternalProduct>} A list of the the external_products on a site.
   */
  listExternalProducts(options?: object): Pager<ExternalProduct>;
  /**
   * Create an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_external_product
   *
   * 
   * @param {ExternalProductCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalProductCreate}
   * @return {Promise<ExternalProduct>} Returns the external product
   */
  createExternalProduct(body: ExternalProductCreate): Promise<ExternalProduct>;
  /**
   * Fetch an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_external_product
   *
   * 
   * @param {string} externalProductId - External product id
   * @return {Promise<ExternalProduct>} Settings for an external product.
   */
  getExternalProduct(externalProductId: string): Promise<ExternalProduct>;
  /**
   * Update an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_external_product
   *
   * 
   * @param {string} externalProductId - External product id
   * @param {ExternalProductUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalProductUpdate}
   * @return {Promise<ExternalProduct>} Settings for an external product.
   */
  updateExternalProduct(externalProductId: string, body: ExternalProductUpdate): Promise<ExternalProduct>;
  /**
   * Deactivate an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_external_products
   *
   * 
   * @param {string} externalProductId - External product id
   * @return {Promise<ExternalProduct>} Deactivated external product.
   */
  deactivateExternalProducts(externalProductId: string): Promise<ExternalProduct>;
  /**
   * List the external product references for an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_product_external_product_references
   *
   * 
   * @param {string} externalProductId - External product id
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<ExternalProductReferenceCollection>} A list of the the external product references for an external product.
   */
  listExternalProductExternalProductReferences(externalProductId: string, options?: object): Pager<ExternalProductReferenceCollection>;
  /**
   * Create an external product reference on an external product
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_external_product_external_product_reference
   *
   * 
   * @param {string} externalProductId - External product id
   * @param {ExternalProductReferenceCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalProductReferenceCreate}
   * @return {Promise<ExternalProductReferenceMini>} Details for the external product reference.
   */
  createExternalProductExternalProductReference(externalProductId: string, body: ExternalProductReferenceCreate): Promise<ExternalProductReferenceMini>;
  /**
   * Fetch an external product reference
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_external_product_external_product_reference
   *
   * 
   * @param {string} externalProductId - External product id
   * @param {string} externalProductReferenceId - External product reference ID, e.g. `d39iun2fw1v4`.
   * @return {Promise<ExternalProductReferenceMini>} Details for an external product reference.
   */
  getExternalProductExternalProductReference(externalProductId: string, externalProductReferenceId: string): Promise<ExternalProductReferenceMini>;
  /**
   * Deactivate an external product reference
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_external_product_external_product_reference
   *
   * 
   * @param {string} externalProductId - External product id
   * @param {string} externalProductReferenceId - External product reference ID, e.g. `d39iun2fw1v4`.
   * @return {Promise<ExternalProductReferenceMini>} Details for an external product reference.
   */
  deactivateExternalProductExternalProductReference(externalProductId: string, externalProductReferenceId: string): Promise<ExternalProductReferenceMini>;
  /**
   * Create an external subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_external_subscription
   *
   * 
   * @param {ExternalSubscriptionCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalSubscriptionCreate}
   * @return {Promise<ExternalSubscription>} Returns the external subscription
   */
  createExternalSubscription(body: ExternalSubscriptionCreate): Promise<ExternalSubscription>;
  /**
   * List the external subscriptions on a site
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_subscriptions
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<ExternalSubscription>} A list of the the external_subscriptions on a site.
   */
  listExternalSubscriptions(options?: object): Pager<ExternalSubscription>;
  /**
   * Fetch an external subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_external_subscription
   *
   * 
   * @param {string} externalSubscriptionId - External subscription ID, external_id or uuid. For ID no prefix is used e.g. `e28zov4fw0v2`. For external_id use prefix `external-id-`, e.g. `external-id-123456` and for uuid use prefix `uuid-` e.g. `uuid-7293239bae62777d8c1ae044a9843633`.
   * @return {Promise<ExternalSubscription>} Settings for an external subscription.
   */
  getExternalSubscription(externalSubscriptionId: string): Promise<ExternalSubscription>;
  /**
   * Update an external subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/put_external_subscription
   *
   * 
   * @param {string} externalSubscriptionId - External subscription id
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {ExternalSubscriptionUpdate} options.body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalSubscriptionUpdate}
   * @return {Promise<ExternalSubscription>} Settings for an external subscription.
   */
  putExternalSubscription(externalSubscriptionId: string, options?: object): Promise<ExternalSubscription>;
  /**
   * List the external invoices on an external subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_subscription_external_invoices
   *
   * 
   * @param {string} externalSubscriptionId - External subscription id
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @return {Pager<ExternalInvoice>} A list of the the external_invoices on a site.
   */
  listExternalSubscriptionExternalInvoices(externalSubscriptionId: string, options?: object): Pager<ExternalInvoice>;
  /**
   * Create an external invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_external_invoice
   *
   * 
   * @param {string} externalSubscriptionId - External subscription id
   * @param {ExternalInvoiceCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalInvoiceCreate}
   * @return {Promise<ExternalInvoice>} Returns the external invoice
   */
  createExternalInvoice(externalSubscriptionId: string, body: ExternalInvoiceCreate): Promise<ExternalInvoice>;
  /**
   * List a site's invoices
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_invoices
   *
   * @example
   * const invoices = client.listInvoices({ params: { limit: 200 } })
   * 
   * for await (const invoice of invoices.each()) {
   *   console.log(invoice.number)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.state - Invoice state.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type when:
   *   - `type=charge`, only charge invoices will be returned.
   *   - `type=credit`, only credit invoices will be returned.
   *   - `type=non-legacy`, only charge and credit invoices will be returned.
   *   - `type=legacy`, only legacy invoices will be returned.
   *   
   * @return {Pager<Invoice>} A list of the site's invoices.
   */
  listInvoices(options?: object): Pager<Invoice>;
  /**
   * Fetch an invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_invoice
   *
   * @example
   * try {
   *   const invoice = await client.getInvoice(invoiceId)
   *   console.log('Fetched Invoice: ', invoice.number)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} An invoice.
   */
  getInvoice(invoiceId: string): Promise<Invoice>;
  /**
   * Update an invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_invoice
   *
   * @example
   * try {
   *   const invoiceUpdate = {
   *     customerNotes: "New notes",
   *     termsAndConditions: "New terms and conditions"
   *   }
   * 
   *   const invoice = await client.updateInvoice(invoiceId, invoiceUpdate)
   *   console.log('Edited invoice: ', invoice.number)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {InvoiceUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {InvoiceUpdate}
   * @return {Promise<Invoice>} An invoice.
   */
  updateInvoice(invoiceId: string, body: InvoiceUpdate): Promise<Invoice>;
  /**
   * Fetch an invoice as a PDF
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_invoice_pdf
   *
   * @example
   * try {
   *   const invoice = await client.getInvoicePdf(invoiceId)
   *   console.log('Fetched Invoice: ', invoice)
   *   const filename = `${downloadDirectory}/nodeinvoice-${invoiceId}.pdf`
   *   await fs.writeFile(filename, invoice.data, 'binary', (err) => {
   *     // throws an error, you could also catch it here
   *     if (err) throw err;
   * 
   *     // success case, the file was saved
   *     console.log('Saved Invoice PDF to', filename)
   *   })
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<BinaryFile>} An invoice as a PDF.
   */
  getInvoicePdf(invoiceId: string): Promise<BinaryFile>;
  /**
   * Apply available credit to a pending or past due charge invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/apply_credit_balance
   *
   * @example
   * try {
   *   const invoice = await client.applyCreditBalance(invoiceId)
   *   console.log('Applied credit balance to invoice: ', invoice)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} The updated invoice.
   */
  applyCreditBalance(invoiceId: string): Promise<Invoice>;
  /**
   * Collect a pending or past due, automatic invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/collect_invoice
   *
   * @example
   * try {
   *   const invoice = await client.collectInvoice(invoiceId)
   *   console.log('Collected invoice: ', invoice.number)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {InvoiceCollect} options.body - The object representing the JSON request to send to the server. It should conform to the schema of {InvoiceCollect}
   * @return {Promise<Invoice>} The updated invoice.
   */
  collectInvoice(invoiceId: string, options?: object): Promise<Invoice>;
  /**
   * Mark an open invoice as failed
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/mark_invoice_failed
   *
   * @example
   * try {
   *   const invoice = await client.markInvoiceFailed(invoiceId)
   *   console.log('Failed invoice: ', invoice.number)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} The updated invoice.
   */
  markInvoiceFailed(invoiceId: string): Promise<Invoice>;
  /**
   * Mark an open invoice as successful
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/mark_invoice_successful
   *
   * @example
   * try {
   *   const invoice = await client.markInvoiceSuccessful(invoiceId)
   *   console.log(`Marked invoice #${invoice.number} successful`)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} The updated invoice.
   */
  markInvoiceSuccessful(invoiceId: string): Promise<Invoice>;
  /**
   * Reopen a closed, manual invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/reopen_invoice
   *
   * @example
   * try {
   *   const invoice = await client.reopenInvoice(invoiceId)
   *   console.log('Reopened invoice: ', invoice.number)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} The updated invoice.
   */
  reopenInvoice(invoiceId: string): Promise<Invoice>;
  /**
   * Void a credit invoice.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/void_invoice
   *
   * @example
   * try {
   *   const invoice = await client.voidInvoice(invoiceId)
   *   console.log('Voided invoice: ', invoice)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Promise<Invoice>} The updated invoice.
   */
  voidInvoice(invoiceId: string): Promise<Invoice>;
  /**
   * Record an external payment for a manual invoices.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/record_external_transaction
   *
   * @example
   * try {
   *   const externalTrx = {
   *     description: "A check collected outside of Recurly",
   *     amount: 10.0,
   *     payment_method: 'check'
   *   }
   *   const transaction = await client.recordExternalTransaction(invoiceId, externalTrx)
   *   console.log('External Transaction: ', transaction)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {ExternalTransaction} body - The object representing the JSON request to send to the server. It should conform to the schema of {ExternalTransaction}
   * @return {Promise<Transaction>} The recorded transaction.
   */
  recordExternalTransaction(invoiceId: string, body: ExternalTransaction): Promise<Transaction>;
  /**
   * List an invoice's line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_invoice_line_items
   *
   * @example
   * const lineItems = client.listInvoiceLineItems(invoiceId, { params: { limit: 200 } })
   * 
   * for await (const lineItem of lineItems.each()) {
   *   console.log(lineItem.id)
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.original - Filter by original field.
   * @param {string} options.params.state - Filter by state field.
   * @param {string} options.params.type - Filter by type field.
   * @return {Pager<LineItem>} A list of the invoice's line items.
   */
  listInvoiceLineItems(invoiceId: string, options?: object): Pager<LineItem>;
  /**
   * List the coupon redemptions applied to an invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_invoice_coupon_redemptions
   *
   * @example
   * const redemptions = client.listInvoiceCouponRedemptions(invoiceId, { params: { limit: 200 } })
   * 
   * for await (const redemption of redemptions.each()) {
   *   console.log(redemption.id)
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<CouponRedemption>} A list of the the coupon redemptions associated with the invoice.
   */
  listInvoiceCouponRedemptions(invoiceId: string, options?: object): Pager<CouponRedemption>;
  /**
   * List an invoice's related credit or charge invoices
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_related_invoices
   *
   * @example
   * const invoices = client.listRelatedInvoices(invoiceId, { params: { limit: 200 } })
   * 
   * for await (const invoice of invoices.each()) {
   *   console.log(invoice.number)
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @return {Pager<Invoice>} A list of the credit or charge invoices associated with the invoice.
   */
  listRelatedInvoices(invoiceId: string, options?: object): Pager<Invoice>;
  /**
   * Refund an invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/refund_invoice
   *
   * @example
   * try {
   *   const invoiceRefund = {
   *     creditCustomerNotes: "Notes on credits",
   *     type: "amount", // could also be "line_items"
   *     amount: 100
   *   }
   * 
   *   const invoice = await client.refundInvoice(invoiceId, invoiceRefund)
   *   console.log('Refunded invoice: ', invoice.number)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} invoiceId - Invoice ID or number. For ID no prefix is used e.g. `e28zov4fw0v2`. For number use prefix `number-`, e.g. `number-1000`. For number with prefix or country code, use `number-` and `prefix`, e.g. `number-TEST-FR1001`
   * @param {InvoiceRefund} body - The object representing the JSON request to send to the server. It should conform to the schema of {InvoiceRefund}
   * @return {Promise<Invoice>} Returns the new credit invoice.
   */
  refundInvoice(invoiceId: string, body: InvoiceRefund): Promise<Invoice>;
  /**
   * Create an invoice for revenue recovery
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_invoice_retry
   *
   * 
   * @param {RecoveryInvoiceCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {RecoveryInvoiceCreate}
   * @return {Promise<InvoiceCollection>} Returns the new invoices.
   */
  createInvoiceRetry(body: RecoveryInvoiceCreate): Promise<InvoiceCollection>;
  /**
   * List a site's line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_line_items
   *
   * @example
   * const lineItems = client.listLineItems({ params: { limit: 200 } })
   * 
   * for await (const item of lineItems.each()) {
   *   console.log(`Item ${item.id} for ${item.amount}`)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.original - Filter by original field.
   * @param {string} options.params.state - Filter by state field.
   * @param {string} options.params.type - Filter by type field.
   * @return {Pager<LineItem>} A list of the site's line items.
   */
  listLineItems(options?: object): Pager<LineItem>;
  /**
   * Fetch a line item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_line_item
   *
   * @example
   * try {
   *   const lineItem = await client.getLineItem(lineItemId)
   *   console.log('Fetched line item: ', lineItem.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} lineItemId - Line Item ID.
   * @return {Promise<LineItem>} A line item.
   */
  getLineItem(lineItemId: string): Promise<LineItem>;
  /**
   * Delete an uninvoiced line item
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_line_item
   *
   * @example
   * try {
   *   await client.removeLineItem(lineItemId)
   *   console.log('Removed line item: ', lineItemId)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} lineItemId - Line Item ID.
   * @return {Promise<Empty>} Line item deleted.
   */
  removeLineItem(lineItemId: string): Promise<Empty>;
  /**
   * List a site's plans
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_plans
   *
   * @example
   * const plans = client.listPlans({ params: { limit: 200 } })
   * 
   * for await (const plan of plans.each()) {
   *   console.log(plan.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<Plan>} A list of plans.
   */
  listPlans(options?: object): Pager<Plan>;
  /**
   * Create a plan
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_plan
   *
   * @example
   * try {
   *   const planCreate = {
   *     name: 'Monthly Coffee Subscription',
   *     code: planCode,
   *     currencies: [
   *       {
   *         currency: 'USD',
   *         unitAmount: 10000
   *       }
   *     ]
   *   }
   *   const plan = await client.createPlan(planCreate)
   *   console.log('Created Plan: ', plan.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {PlanCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PlanCreate}
   * @return {Promise<Plan>} A plan.
   */
  createPlan(body: PlanCreate): Promise<Plan>;
  /**
   * Fetch a plan
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_plan
   *
   * @example
   * try {
   *   const plan = await client.getPlan(planId)
   *   console.log('Fetched plan: ', plan.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<Plan>} A plan.
   */
  getPlan(planId: string): Promise<Plan>;
  /**
   * Update a plan
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_plan
   *
   * @example
   * try {
   *   const planUpdate = {
   *     name: 'New monthly coffee subscription'
   *   }
   *   const plan = await client.updatePlan(planId, planUpdate)
   *   console.log('Updated plan: ', plan.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {PlanUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PlanUpdate}
   * @return {Promise<Plan>} A plan.
   */
  updatePlan(planId: string, body: PlanUpdate): Promise<Plan>;
  /**
   * Remove a plan
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_plan
   *
   * @example
   * try {
   *   const plan = await client.removePlan(planId)
   *   console.log('Removed plan: ', plan.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<Plan>} Plan deleted
   */
  removePlan(planId: string): Promise<Plan>;
  /**
   * List a plan's add-ons
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_plan_add_ons
   *
   * @example
   * const addOns = client.listPlanAddOns(planId, { params: { limit: 200 } })
   * 
   * for await (const addOn of addOns.each()) {
   *   console.log(addOn.code)
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<AddOn>} A list of add-ons.
   */
  listPlanAddOns(planId: string, options?: object): Pager<AddOn>;
  /**
   * Create an add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_plan_add_on
   *
   * @example
   * try {
   *   const addOnCreate = {
   *     code: 'coffee_grinder',
   *     name: 'A quality grinder for your beans',
   *     defaultQuantity: 1,
   *     currencies: [
   *       {
   *         currency: 'USD',
   *         unitAmount: 10000
   *       }
   *     ]
   *   }
   * 
   *   const addOn = await client.createPlanAddOn(planId, addOnCreate)
   *   console.log('Created add-on: ', addOn.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {AddOnCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AddOnCreate}
   * @return {Promise<AddOn>} An add-on.
   */
  createPlanAddOn(planId: string, body: AddOnCreate): Promise<AddOn>;
  /**
   * Fetch a plan's add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_plan_add_on
   *
   * @example
   * try {
   *   const addOn = await client.getPlanAddOn(planId, addOnId)
   *   console.log('Fetched add-on: ', addOn.code)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<AddOn>} An add-on.
   */
  getPlanAddOn(planId: string, addOnId: string): Promise<AddOn>;
  /**
   * Update an add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_plan_add_on
   *
   * @example
   * try {
   *   const addOnUpdate = {
   *     name: 'New AddOn Name',
   *   }
   *   const addOn = await client.updatePlanAddOn(planId, addOnId, addOnUpdate)
   *   console.log('Updated add-on: ', addOn)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {AddOnUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {AddOnUpdate}
   * @return {Promise<AddOn>} An add-on.
   */
  updatePlanAddOn(planId: string, addOnId: string, body: AddOnUpdate): Promise<AddOn>;
  /**
   * Remove an add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_plan_add_on
   *
   * @example
   * try {
   *   const addOn = await client.removePlanAddOn(planId, addOnId)
   *   console.log('Removed plan add-on: ', addOn)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} planId - Plan ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<AddOn>} Add-on deleted
   */
  removePlanAddOn(planId: string, addOnId: string): Promise<AddOn>;
  /**
   * List a site's price segments
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_price_segments
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @return {Pager<PriceSegment>} A list of price segments.
   */
  listPriceSegments(options?: object): Pager<PriceSegment>;
  /**
   * Fetch a price segment
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_price_segment
   *
   * 
   * @param {string} priceSegmentId - The price segment ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<PriceSegment>} A price segment.
   */
  getPriceSegment(priceSegmentId: string): Promise<PriceSegment>;
  /**
   * List a site's add-ons
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_add_ons
   *
   * @example
   * const addOns = client.listAddOns({ params: { limit: 200 } })
   * 
   * for await (const addOn of addOns.each()) {
   *   console.log(addOn.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   * @return {Pager<AddOn>} A list of add-ons.
   */
  listAddOns(options?: object): Pager<AddOn>;
  /**
   * Fetch an add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_add_on
   *
   * @example
   * try {
   *   const addOn = await client.getAddOn(addOnId)
   *   console.log('Fetched add-on: ', addOn)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @return {Promise<AddOn>} An add-on.
   */
  getAddOn(addOnId: string): Promise<AddOn>;
  /**
   * List a site's shipping methods
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_shipping_methods
   *
   * @example
   * const methods = client.listShippingMethods({ params: { limit: 200 } })
   * 
   * for await (const method of methods.each()) {
   *   console.log(method.code)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<ShippingMethod>} A list of the site's shipping methods.
   */
  listShippingMethods(options?: object): Pager<ShippingMethod>;
  /**
   * Create a new shipping method
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_shipping_method
   *
   * 
   * @param {ShippingMethodCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ShippingMethodCreate}
   * @return {Promise<ShippingMethod>} A new shipping method.
   */
  createShippingMethod(body: ShippingMethodCreate): Promise<ShippingMethod>;
  /**
   * Fetch a shipping method
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_shipping_method
   *
   * 
   * @param {string} shippingMethodId - Shipping Method ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-usps_2-day`.
   * @return {Promise<ShippingMethod>} A shipping method.
   */
  getShippingMethod(shippingMethodId: string): Promise<ShippingMethod>;
  /**
   * Update an active Shipping Method
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_shipping_method
   *
   * 
   * @param {string} shippingMethodId - Shipping Method ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-usps_2-day`.
   * @param {ShippingMethodUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {ShippingMethodUpdate}
   * @return {Promise<ShippingMethod>} The updated shipping method.
   */
  updateShippingMethod(shippingMethodId: string, body: ShippingMethodUpdate): Promise<ShippingMethod>;
  /**
   * Deactivate a shipping method
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_shipping_method
   *
   * 
   * @param {string} shippingMethodId - Shipping Method ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-usps_2-day`.
   * @return {Promise<ShippingMethod>} A shipping method.
   */
  deactivateShippingMethod(shippingMethodId: string): Promise<ShippingMethod>;
  /**
   * List a site's subscriptions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_subscriptions
   *
   * @example
   * const subscriptions = client.listSubscriptions({ params: { limit: 200 } })
   * 
   * for await (const subscription of subscriptions.each()) {
   *   console.log(subscription.uuid)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.state - Filter by state.
   *   
   *   - When `state=active`, `state=canceled`, `state=expired`, or `state=future`, subscriptions with states that match the query and only those subscriptions will be returned.
   *   - When `state=in_trial`, only subscriptions that have a trial_started_at date earlier than now and a trial_ends_at date later than now will be returned.
   *   - When `state=live`, only subscriptions that are in an active, canceled, or future state or are in trial will be returned.
   *   
   * @return {Pager<Subscription>} A list of the site's subscriptions.
   */
  listSubscriptions(options?: object): Pager<Subscription>;
  /**
   * Create a new subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_subscription
   *
   * @example
   * try {
   *   let subscriptionReq = {
   *     planCode: planCode,
   *     currency: `USD`,
   *     account: {
   *       code: accountCode
   *     }
   *   }
   *   let sub = await client.createSubscription(subscriptionReq)
   *   console.log('Created subscription: ', sub.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {SubscriptionCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionCreate}
   * @return {Promise<Subscription>} A subscription.
   */
  createSubscription(body: SubscriptionCreate): Promise<Subscription>;
  /**
   * Fetch a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_subscription
   *
   * @example
   * try {
   *   const subscription = await client.getSubscription(subscriptionId)
   *   console.log('Fetched subscription: ', subscription.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Subscription>} A subscription.
   */
  getSubscription(subscriptionId: string): Promise<Subscription>;
  /**
   * Update a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_subscription
   *
   * @example
   * try {
   *   const update = {
   *     termsAndConditions: "Some new terms and conditions",
   *     customerNotes: "Some new customer notes"
   *   }
   *   const subscription = await client.updateSubscription(subscriptionId, update)
   *   console.log('Modified subscription: ', subscription.uuid)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {SubscriptionUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionUpdate}
   * @return {Promise<Subscription>} A subscription.
   */
  updateSubscription(subscriptionId: string, body: SubscriptionUpdate): Promise<Subscription>;
  /**
   * Terminate a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/terminate_subscription
   *
   * @example
   * try {
   *   const subscription = await client.terminateSubscription(subscriptionId)
   *   console.log('Terminated subscription: ', subscription.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.refund - The type of refund to perform:
   *   
   *   * `full` - Performs a full refund of the last invoice for the current subscription term.
   *   * `partial` - Prorates a refund based on the amount of time remaining in the current bill cycle.
   *   * `none` - Terminates the subscription without a refund.
   *   
   *   In the event that the most recent invoice is a $0 invoice paid entirely by credit, Recurly will apply the credit back to the customer’s account.
   *   
   *   You may also terminate a subscription with no refund and then manually refund specific invoices.
   *   
   * @param {boolean} options.params.charge - Applicable only if the subscription has usage based add-ons and unbilled usage logged for the current billing cycle. If true, current billing cycle unbilled usage is billed on the final invoice. If false, Recurly will create a negative usage record for current billing cycle usage that will zero out the final invoice line items.
   * @return {Promise<Subscription>} An expired subscription.
   */
  terminateSubscription(subscriptionId: string, options?: object): Promise<Subscription>;
  /**
   * Cancel a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/cancel_subscription
   *
   * @example
   * try {
   *   let expiredSub = await client.cancelSubscription(subscriptionId)
   *   console.log('Canceled Subscription: ', expiredSub.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {SubscriptionCancel} options.body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionCancel}
   * @return {Promise<Subscription>} A canceled or failed subscription.
   */
  cancelSubscription(subscriptionId: string, options?: object): Promise<Subscription>;
  /**
   * Reactivate a canceled subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/reactivate_subscription
   *
   * @example
   * try {
   *   const subscription = await client.reactivateSubscription(subscriptionId)
   *   console.log('Reactivated subscription: ', subscription.uuid)
   * } catch(err) {
   * 
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Subscription>} An active subscription.
   */
  reactivateSubscription(subscriptionId: string): Promise<Subscription>;
  /**
   * Pause subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/pause_subscription
   *
   * @example
   * try {
   *   let pauseReq = {
   *     remaining_pause_cycles: 2,
   *   }
   *   const subscription = await client.pauseSubscription(subscriptionId, pauseReq)
   *   console.log('Paused subscription: ', subscription.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {SubscriptionPause} body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionPause}
   * @return {Promise<Subscription>} A subscription.
   */
  pauseSubscription(subscriptionId: string, body: SubscriptionPause): Promise<Subscription>;
  /**
   * Resume subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/resume_subscription
   *
   * @example
   * try {
   *   const subscription = await client.resumeSubscription(subscriptionId)
   *   console.log('Resumed subscription: ', subscription.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Subscription>} A subscription.
   */
  resumeSubscription(subscriptionId: string): Promise<Subscription>;
  /**
   * Convert trial subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/convert_trial
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Subscription>} A subscription.
   */
  convertTrial(subscriptionId: string): Promise<Subscription>;
  /**
   * Fetch a preview of a subscription's renewal invoice(s)
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_preview_renewal
   *
   * @example
   * try {
   *   const invoiceCollection = await client.getPreviewRenewal(subscriptionId)
   *   console.log('Fetched Renewal Preview with total: ', invoiceCollection.chargeInvoice.total)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<InvoiceCollection>} A preview of the subscription's renewal invoice(s).
   */
  getPreviewRenewal(subscriptionId: string): Promise<InvoiceCollection>;
  /**
   * Fetch a subscription's pending change
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_subscription_change
   *
   * @example
   * try {
   *   const change = await client.getSubscriptionChange(subscriptionId)
   *   console.log('Fetched subscription change: ', change.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<SubscriptionChange>} A subscription's pending change.
   */
  getSubscriptionChange(subscriptionId: string): Promise<SubscriptionChange>;
  /**
   * Create a new subscription change
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_subscription_change
   *
   * @example
   * try {
   *   const subscriptionChangeCreate = {
   *     planCode: newPlanCode,
   *     timeframe: 'now'
   *   }
   * 
   *   const change = await client.createSubscriptionChange(subscriptionId, subscriptionChangeCreate)
   *   console.log('Created subscription change: ', change.id)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {SubscriptionChangeCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionChangeCreate}
   * @return {Promise<SubscriptionChange>} A subscription change.
   */
  createSubscriptionChange(subscriptionId: string, body: SubscriptionChangeCreate): Promise<SubscriptionChange>;
  /**
   * Delete the pending subscription change
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_subscription_change
   *
   * @example
   * try {
   *   await client.removeSubscriptionChange(subscriptionId)
   *   console.log('Removed subscription change: ', subscriptionId)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Empty>} Subscription change was deleted.
   */
  removeSubscriptionChange(subscriptionId: string): Promise<Empty>;
  /**
   * Preview a new subscription change
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/preview_subscription_change
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {SubscriptionChangeCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {SubscriptionChangeCreate}
   * @return {Promise<SubscriptionChange>} A subscription change.
   */
  previewSubscriptionChange(subscriptionId: string, body: SubscriptionChangeCreate): Promise<SubscriptionChange>;
  /**
   * List a subscription's invoices
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_subscription_invoices
   *
   * @example
   * const invoices = client.listSubscriptionInvoices(subscriptionId, { params: { limit: 200 } })
   * 
   * for await (const invoice of invoices.each()) {
   *   console.log(invoice.number)
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.state - Invoice state.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type when:
   *   - `type=charge`, only charge invoices will be returned.
   *   - `type=credit`, only credit invoices will be returned.
   *   - `type=non-legacy`, only charge and credit invoices will be returned.
   *   - `type=legacy`, only legacy invoices will be returned.
   *   
   * @return {Pager<Invoice>} A list of the subscription's invoices.
   */
  listSubscriptionInvoices(subscriptionId: string, options?: object): Pager<Invoice>;
  /**
   * List a subscription's line items
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_subscription_line_items
   *
   * @example
   * const lineItems = client.listSubscriptionLineItems(subscriptionId, { params: { limit: 200 } })
   * 
   * for await (const lineItem of lineItems.each()) {
   *   console.log(lineItem.id)
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.original - Filter by original field.
   * @param {string} options.params.state - Filter by state field.
   * @param {string} options.params.type - Filter by type field.
   * @return {Pager<LineItem>} A list of the subscription's line items.
   */
  listSubscriptionLineItems(subscriptionId: string, options?: object): Pager<LineItem>;
  /**
   * List the coupon redemptions for a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_subscription_coupon_redemptions
   *
   * @example
   * const redemptions = client.listSubscriptionCouponRedemptions(subscriptionId, { params: { limit: 200 } })
   * 
   * for await (const redemption of redemptions.each()) {
   *   console.log(redemption.id)
   * }
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @return {Pager<CouponRedemption>} A list of the the coupon redemptions on a subscription.
   */
  listSubscriptionCouponRedemptions(subscriptionId: string, options?: object): Pager<CouponRedemption>;
  /**
   * Show the coupon redemption for a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_subscription_coupon_redemption
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {string} couponRedemptionId - Coupon Redemption ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<CouponRedemption>} The coupon redemption on a subscription.
   */
  getSubscriptionCouponRedemption(subscriptionId: string, couponRedemptionId: string): Promise<CouponRedemption>;
  /**
   * Delete the coupon redemption from a subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_subscription_coupon_redemption
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {string} couponRedemptionId - Coupon Redemption ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<CouponRedemption>} Coupon redemption deleted.
   */
  removeSubscriptionCouponRedemption(subscriptionId: string, couponRedemptionId: string): Promise<CouponRedemption>;
  /**
   * List a subscription add-on's usage records
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_usage
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `usage_timestamp` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=usage_timestamp` or `sort=recorded_timestamp`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=usage_timestamp` or `sort=recorded_timestamp`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.billingStatus - Filter by usage record's billing status
   * @return {Pager<Usage>} A list of the subscription add-on's usage records.
   */
  listUsage(subscriptionId: string, addOnId: string, options?: object): Pager<Usage>;
  /**
   * Log a usage record on this subscription add-on
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_usage
   *
   * 
   * @param {string} subscriptionId - Subscription ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @param {string} addOnId - Add-on ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-gold`.
   * @param {UsageCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {UsageCreate}
   * @return {Promise<Usage>} The created usage record.
   */
  createUsage(subscriptionId: string, addOnId: string, body: UsageCreate): Promise<Usage>;
  /**
   * Get a usage record
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_usage
   *
   * 
   * @param {string} usageId - Usage Record ID.
   * @return {Promise<Usage>} The usage record.
   */
  getUsage(usageId: string): Promise<Usage>;
  /**
   * Update a usage record
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_usage
   *
   * 
   * @param {string} usageId - Usage Record ID.
   * @param {UsageCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {UsageCreate}
   * @return {Promise<Usage>} The updated usage record.
   */
  updateUsage(usageId: string, body: UsageCreate): Promise<Usage>;
  /**
   * Delete a usage record.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/remove_usage
   *
   * 
   * @param {string} usageId - Usage Record ID.
   * @return {Promise<Empty>} Usage was successfully deleted.
   */
  removeUsage(usageId: string): Promise<Empty>;
  /**
   * List a site's transactions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_transactions
   *
   * @example
   * const transactions = client.listTransactions({ params: { limit: 200 } })
   * 
   * for await (const transaction of transactions.each()) {
   *   console.log(transaction.uuid)
   * }
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type field. The value `payment` will return both `purchase` and `capture` transactions.
   * @param {string} options.params.success - Filter by success field.
   * @return {Pager<Transaction>} A list of the site's transactions.
   */
  listTransactions(options?: object): Pager<Transaction>;
  /**
   * Fetch a transaction
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_transaction
   *
   * @example
   * try {
   *   const transaction = await client.getTransaction(transactionId)
   *   console.log('Fetched transaction: ', transaction.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.NotFoundError) {
   *     // If the request was not found, you may want to alert the user or
   *     // just return null
   *     console.log('Resource Not Found')
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {string} transactionId - Transaction ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<Transaction>} A transaction.
   */
  getTransaction(transactionId: string): Promise<Transaction>;
  /**
   * Fetch a unique coupon code
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_unique_coupon_code
   *
   * 
   * @param {string} uniqueCouponCodeId - Unique Coupon Code ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-abc-8dh2-def`.
   * @return {Promise<UniqueCouponCode>} A unique coupon code.
   */
  getUniqueCouponCode(uniqueCouponCodeId: string): Promise<UniqueCouponCode>;
  /**
   * Deactivate a unique coupon code
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_unique_coupon_code
   *
   * 
   * @param {string} uniqueCouponCodeId - Unique Coupon Code ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-abc-8dh2-def`.
   * @return {Promise<UniqueCouponCode>} A unique coupon code.
   */
  deactivateUniqueCouponCode(uniqueCouponCodeId: string): Promise<UniqueCouponCode>;
  /**
   * Restore a unique coupon code
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/reactivate_unique_coupon_code
   *
   * 
   * @param {string} uniqueCouponCodeId - Unique Coupon Code ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-abc-8dh2-def`.
   * @return {Promise<UniqueCouponCode>} A unique coupon code.
   */
  reactivateUniqueCouponCode(uniqueCouponCodeId: string): Promise<UniqueCouponCode>;
  /**
   * Create a new purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_purchase
   *
   * @example
   * try {
   *   let purchaseReq = {
   *     currency: 'USD',
   *     account: {
   *       code: accountCode,
   *       firstName: 'Benjamin',
   *       lastName: 'Du Monde',
   *       billingInfo: {
   *         tokenId: rjsTokenId
   *       }
   *     },
   *     subscriptions: [
   *       { planCode: planCode },
   *     ]
   *   }
   *   let invoiceCollection = await client.createPurchase(purchaseReq)
   *   console.log('Created Charge Invoice: ', invoiceCollection.chargeInvoice)
   *   console.log('Created Credit Invoices: ', invoiceCollection.creditInvoices)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {PurchaseCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PurchaseCreate}
   * @return {Promise<InvoiceCollection>} Returns the new invoices
   */
  createPurchase(body: PurchaseCreate): Promise<InvoiceCollection>;
  /**
   * Preview a new purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/preview_purchase
   *
   * @example
   * try {
   *   let purchaseReq = {
   *     currency: 'USD',
   *     account: {
   *       firstName: 'Benjamin',
   *       lastName: 'Du Monde',
   *       code: accountCode,
   *       billingInfo: {
   *         tokenId: rjsTokenId
   *       }
   *     },
   *     subscriptions: [
   *       { planCode: planCode },
   *     ]
   *   }
   *   let invoiceCollection = await client.previewPurchase(purchaseReq)
   *   console.log('Preview Charge Invoice: ', invoiceCollection.chargeInvoice)
   *   console.log('Preview Credit Invoices: ', invoiceCollection.creditInvoices)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {PurchaseCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PurchaseCreate}
   * @return {Promise<InvoiceCollection>} Returns preview of the new invoices
   */
  previewPurchase(body: PurchaseCreate): Promise<InvoiceCollection>;
  /**
   * Create a pending purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_pending_purchase
   *
   * @example
   * try {
   *   const purchaseReq = {
   *     currency: 'EUR',
   *     account: {
   *       code: accountCode,
   *       email: 'example@recurly.com',
   *       billingInfo: {
   *         firstName: 'Benjamin',
   *         lastName: 'Du Monde',
   *         onlineBankingPaymentType: 'ideal'
   *       },
   *     },
   *     lineItems: [
   *       {
   *         currency: 'EUR',
   *         unitAmount: 1000,
   *         type: 'charge'
   *       }
   *     ]
   *   };
   *   const invoiceCollection = await client.createPendingPurchase(purchaseReq)
   *   console.log('Created ChargeInvoice with UUID: ', invoiceCollection.chargeInvoice.uuid)
   * } catch (err) {
   *   if (err instanceof recurly.errors.ValidationError) {
   *     // If the request was not valid, you may want to tell your user
   *     // why. You can find the invalid params and reasons in err.params
   *     console.log('Failed validation', err.params)
   *   } else {
   *     // If we don't know what to do with the err, we should
   *     // probably re-raise and let our web framework and logger handle it
   *     console.log('Unknown Error: ', err)
   *   }
   * }
   * 
   * @param {PurchaseCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PurchaseCreate}
   * @return {Promise<InvoiceCollection>} Returns the pending invoice
   */
  createPendingPurchase(body: PurchaseCreate): Promise<InvoiceCollection>;
  /**
   * Authorize a purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_authorize_purchase
   *
   * 
   * @param {PurchaseCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {PurchaseCreate}
   * @return {Promise<InvoiceCollection>} Returns the authorize invoice
   */
  createAuthorizePurchase(body: PurchaseCreate): Promise<InvoiceCollection>;
  /**
   * Capture a purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_capture_purchase
   *
   * 
   * @param {string} transactionId - Transaction ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<InvoiceCollection>} Returns the captured invoice
   */
  createCapturePurchase(transactionId: string): Promise<InvoiceCollection>;
  /**
   * Cancel Purchase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/cancelPurchase
   *
   * 
   * @param {string} transactionId - Transaction ID or UUID. For ID no prefix is used e.g. `e28zov4fw0v2`. For UUID use prefix `uuid-`, e.g. `uuid-123457890`.
   * @return {Promise<InvoiceCollection>} Returns the cancelled invoice
   */
  cancelpurchase(transactionId: string): Promise<InvoiceCollection>;
  /**
   * List the dates that have an available export to download.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_export_dates
   *
   * @example
   * try {
   *   const export_dates = await client.getExportDates()
   *   export_dates.dates.forEach(date => {
   *     console.log(`Exports are available for: ${date}`)
   *   })
   * } catch (err) {
   *   if (err instanceof recurly.ApiError) {
   *     console.log('Unexpected error', err)
   *   }
   * }
   * 
   * @return {Promise<ExportDates>} Returns a list of dates.
   */
  getExportDates(): Promise<ExportDates>;
  /**
   * List of the export files that are available to download.
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_export_files
   *
   * @example
   * try {
   *   const export_files = await client.getExportFiles(export_date)
   *   export_files.files.forEach(file => {
   *     console.log(`Export file download URL: ${file.href}`)
   *   })
   * } catch (err) {
   *   if (err instanceof recurly.ApiError) {
   *     console.log('Unexpected error', err)
   *   }
   * }
   * 
   * @param {string} exportDate - Date for which to get a list of available automated export files. Date must be in YYYY-MM-DD format.
   * @return {Promise<ExportFiles>} Returns a list of export files to download.
   */
  getExportFiles(exportDate: string): Promise<ExportFiles>;
  /**
   * List the dunning campaigns for a site
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_dunning_campaigns
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<DunningCampaign>} A list of the the dunning_campaigns on an account.
   */
  listDunningCampaigns(options?: object): Pager<DunningCampaign>;
  /**
   * Create a new dunning campaign
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_dunning_campaign
   *
   * 
   * @param {DunningCampaignCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {DunningCampaignCreate}
   * @return {Promise<DunningCampaign>} A new dunning campaign.
   */
  createDunningCampaign(body: DunningCampaignCreate): Promise<DunningCampaign>;
  /**
   * Fetch a dunning campaign
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_dunning_campaign
   *
   * 
   * @param {string} dunningCampaignId - Dunning Campaign ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<DunningCampaign>} Settings for a dunning campaign.
   */
  getDunningCampaign(dunningCampaignId: string): Promise<DunningCampaign>;
  /**
   * Update a dunning campaign
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/update_dunning_campaign
   *
   * 
   * @param {string} dunningCampaignId - Dunning Campaign ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {DunningCampaignUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {DunningCampaignUpdate}
   * @return {Promise<DunningCampaign>} The updated dunning campaign.
   */
  updateDunningCampaign(dunningCampaignId: string, body: DunningCampaignUpdate): Promise<DunningCampaign>;
  /**
   * Deactivate a dunning campaign
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/deactivate_dunning_campaign
   *
   * 
   * @param {string} dunningCampaignId - Dunning Campaign ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<DunningCampaign>} The deactivated dunning campaign.
   */
  deactivateDunningCampaign(dunningCampaignId: string): Promise<DunningCampaign>;
  /**
   * List the custom email templates assignable to a dunning campaign interval
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_dunning_campaign_email_templates
   *
   * 
   * @return {Pager<DunningCampaignEmailTemplate>} A list of the site's assignable custom email templates.
   */
  listDunningCampaignEmailTemplates(options?: object): Pager<DunningCampaignEmailTemplate>;
  /**
   * Assign a dunning campaign to multiple plans
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/put_dunning_campaign_bulk_update
   *
   * 
   * @param {string} dunningCampaignId - Dunning Campaign ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {DunningCampaignsBulkUpdate} body - The object representing the JSON request to send to the server. It should conform to the schema of {DunningCampaignsBulkUpdate}
   * @return {Promise<DunningCampaignsBulkUpdateResponse>} A list of updated plans.
   */
  putDunningCampaignBulkUpdate(dunningCampaignId: string, body: DunningCampaignsBulkUpdate): Promise<DunningCampaignsBulkUpdateResponse>;
  /**
   * Show the invoice templates for a site
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_invoice_templates
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<InvoiceTemplate>} A list of the the invoice templates on a site.
   */
  listInvoiceTemplates(options?: object): Pager<InvoiceTemplate>;
  /**
   * Fetch an invoice template
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_invoice_template
   *
   * 
   * @param {string} invoiceTemplateId - Invoice template ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @return {Promise<InvoiceTemplate>} Settings for an invoice template.
   */
  getInvoiceTemplate(invoiceTemplateId: string): Promise<InvoiceTemplate>;
  /**
   * List the external invoices on a site
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_invoices
   *
   * 
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @return {Pager<ExternalInvoice>} A list of the the external_invoices on a site.
   */
  listExternalInvoices(options?: object): Pager<ExternalInvoice>;
  /**
   * Fetch an external invoice
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/show_external_invoice
   *
   * 
   * @param {string} externalInvoiceId - External invoice ID, e.g. `e28zov4fw0v2`.
   * @return {Promise<ExternalInvoice>} Returns the external invoice
   */
  showExternalInvoice(externalInvoiceId: string): Promise<ExternalInvoice>;
  /**
   * List the external payment phases on an external subscription
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_external_subscription_external_payment_phases
   *
   * 
   * @param {string} externalSubscriptionId - External subscription id
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @return {Pager<ExternalPaymentPhase>} A list of the the external_payment_phases on a site.
   */
  listExternalSubscriptionExternalPaymentPhases(externalSubscriptionId: string, options?: object): Pager<ExternalPaymentPhase>;
  /**
   * Fetch an external payment phase
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_external_subscription_external_payment_phase
   *
   * 
   * @param {string} externalSubscriptionId - External subscription id
   * @param {string} externalPaymentPhaseId - External payment phase ID, e.g. `a34ypb2ef9w1`.
   * @return {Promise<ExternalPaymentPhase>} Details for an external payment phase.
   */
  getExternalSubscriptionExternalPaymentPhase(externalSubscriptionId: string, externalPaymentPhaseId: string): Promise<ExternalPaymentPhase>;
  /**
   * List entitlements granted to an account
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_entitlements
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.state - Filter the entitlements based on the state of the applicable subscription.
   *   
   *   - When `state=active`, `state=canceled`, `state=expired`, or `state=future`, subscriptions with states that match the query and only those subscriptions will be returned.
   *   - When no state is provided, subscriptions with active or canceled states will be returned.
   *   
   * @return {Pager<Entitlement>} A list of the entitlements granted to an account.
   */
  listEntitlements(accountId: string, options?: object): Pager<Entitlement>;
  /**
   * List an account's external subscriptions
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_account_external_subscriptions
   *
   * 
   * @param {string} accountId - Account ID or code. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-bob`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @return {Pager<ExternalSubscription>} A list of the the external_subscriptions on an account.
   */
  listAccountExternalSubscriptions(accountId: string, options?: object): Pager<ExternalSubscription>;
  /**
   * Fetch a business entity
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_business_entity
   *
   * 
   * @param {string} businessEntityId - Business Entity ID. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-entity1`.
   * @return {Promise<BusinessEntity>} Business entity details
   */
  getBusinessEntity(businessEntityId: string): Promise<BusinessEntity>;
  /**
   * List business entities
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_business_entities
   *
   * 
   * @return {Pager<BusinessEntity>} List of all business entities on your site.
   */
  listBusinessEntities(options?: object): Pager<BusinessEntity>;
  /**
   * List gift cards
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_gift_cards
   *
   * 
   * @return {Pager<GiftCard>} List of all created gift cards on your site.
   */
  listGiftCards(options?: object): Pager<GiftCard>;
  /**
   * Create gift card
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/create_gift_card
   *
   * 
   * @param {GiftCardCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {GiftCardCreate}
   * @return {Promise<GiftCard>} Returns the gift card
   */
  createGiftCard(body: GiftCardCreate): Promise<GiftCard>;
  /**
   * Fetch a gift card
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/get_gift_card
   *
   * 
   * @param {string} giftCardId - Gift Card ID, e.g. `e28zov4fw0v2`.
   * @return {Promise<GiftCard>} Gift card details
   */
  getGiftCard(giftCardId: string): Promise<GiftCard>;
  /**
   * Preview gift card
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/preview_gift_card
   *
   * 
   * @param {GiftCardCreate} body - The object representing the JSON request to send to the server. It should conform to the schema of {GiftCardCreate}
   * @return {Promise<GiftCard>} Returns the gift card
   */
  previewGiftCard(body: GiftCardCreate): Promise<GiftCard>;
  /**
   * Redeem gift card
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/redeem_gift_card
   *
   * 
   * @param {string} redemptionCode - Gift Card redemption code, e.g., `N1A2T8IRXSCMO40V`.
   * @param {GiftCardRedeem} body - The object representing the JSON request to send to the server. It should conform to the schema of {GiftCardRedeem}
   * @return {Promise<GiftCard>} Redeems and returns the gift card
   */
  redeemGiftCard(redemptionCode: string, body: GiftCardRedeem): Promise<GiftCard>;
  /**
   * List a business entity's invoices
   *
   * API docs: https://developers.recurly.com/api/v2021-02-25#operation/list_business_entity_invoices
   *
   * 
   * @param {string} businessEntityId - Business Entity ID. For ID no prefix is used e.g. `e28zov4fw0v2`. For code use prefix `code-`, e.g. `code-entity1`.
   * @param {Object} options - Optional configurations for the request
   * @param {Object} options.params - The optional url parameters for this request.
   * @param {string[]} options.params.ids - Filter results by their IDs. Up to 200 IDs can be passed at once using
   *   commas as separators, e.g. `ids=h1at4d57xlmy,gyqgg0d3v9n1,jrsm5b4yefg6`.
   *   
   *   **Important notes:**
   *   
   *   * The `ids` parameter cannot be used with any other ordering or filtering
   *     parameters (`limit`, `order`, `sort`, `begin_time`, `end_time`, etc)
   *   * Invalid or unknown IDs will be ignored, so you should check that the
   *     results correspond to your request.
   *   * Records are returned in an arbitrary order. Since results are all
   *     returned at once you can sort the records yourself.
   *   
   * @param {string} options.params.state - Invoice state.
   * @param {number} options.params.limit - Limit number of records 1-200.
   * @param {string} options.params.order - Sort order.
   * @param {string} options.params.sort - Sort field. You *really* only want to sort by `updated_at` in ascending
   *   order. In descending order updated records will move behind the cursor and could
   *   prevent some records from being returned.
   *   
   * @param {Date} options.params.beginTime - Inclusively filter by begin_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {Date} options.params.endTime - Inclusively filter by end_time when `sort=created_at` or `sort=updated_at`.
   *   **Note:** this value is an ISO8601 timestamp. A partial timestamp that does not include a time zone will default to UTC.
   *   
   * @param {string} options.params.type - Filter by type when:
   *   - `type=charge`, only charge invoices will be returned.
   *   - `type=credit`, only credit invoices will be returned.
   *   - `type=non-legacy`, only charge and credit invoices will be returned.
   *   - `type=legacy`, only legacy invoices will be returned.
   *   
   * @return {Pager<Invoice>} A list of the business entity's invoices.
   */
  listBusinessEntityInvoices(businessEntityId: string, options?: object): Pager<Invoice>;

}

export class ApiError extends Error {
  constructor (message: string, type: string, attributes: any);
  getResponse: () => Response;
}

declare namespace errors {
  export class ResponseError extends ApiError { }
  export class ServerError extends ResponseError { }
  export class InternalServerError extends ServerError { }
  export class ServiceNotAvailableError extends InternalServerError { }
  export class TaxServiceError extends InternalServerError { }
  export class BadGatewayError extends ServerError { }
  export class ServiceUnavailableError extends ServerError { }
  export class TimeoutError extends ServerError { }
  export class RedirectionError extends ResponseError { }
  export class NotModifiedError extends ResponseError { }
  export class ClientError extends ApiError { }
  export class BadRequestError extends ClientError { }
  export class InvalidContentTypeError extends BadRequestError { }
  export class UnauthorizedError extends ClientError { }
  export class PaymentRequiredError extends ClientError { }
  export class ForbiddenError extends ClientError { }
  export class InvalidApiKeyError extends ForbiddenError { }
  export class InvalidPermissionsError extends ForbiddenError { }
  export class NotFoundError extends ClientError { }
  export class NotAcceptableError extends ClientError { }
  export class UnknownApiVersionError extends NotAcceptableError { }
  export class UnavailableInApiVersionError extends NotAcceptableError { }
  export class InvalidApiVersionError extends NotAcceptableError { }
  export class PreconditionFailedError extends ClientError { }
  export class UnprocessableEntityError extends ClientError { }
  export class ValidationError extends UnprocessableEntityError { }
  export class MissingFeatureError extends UnprocessableEntityError { }
  export class TransactionError extends UnprocessableEntityError { }
  export class SimultaneousRequestError extends UnprocessableEntityError { }
  export class ImmutableSubscriptionError extends UnprocessableEntityError { }
  export class InvalidTokenError extends UnprocessableEntityError { }
  export class TooManyRequestsError extends ClientError { }
  export class RateLimitedError extends TooManyRequestsError { }

  export const ERROR_MAP: {
    500: InternalServerError;
    502: BadGatewayError;
    503: ServiceUnavailableError;
    504: TimeoutError;
    304: NotModifiedError;
    400: BadRequestError;
    401: UnauthorizedError;
    402: PaymentRequiredError;
    403: ForbiddenError;
    404: NotFoundError;
    406: NotAcceptableError;
    412: PreconditionFailedError;
    422: UnprocessableEntityError;
    429: TooManyRequestsError;
  };
}
