// functions/src/services/mpesa.js
// M-Pesa Daraja 2.0 — C2B (Customer to Business) integration
// Handles: access token generation, C2B URL registration, callback parsing

import axios from 'axios'

// ─── Config ───────────────────────────────────────────────────────────────────

const BASE_URL =
  process.env.MPESA_ENVIRONMENT === 'production'
    ? process.env.MPESA_PRODUCTION_BASE_URL
    : process.env.MPESA_SANDBOX_BASE_URL

const CONSUMER_KEY    = process.env.MPESA_CONSUMER_KEY
const CONSUMER_SECRET = process.env.MPESA_CONSUMER_SECRET
const SHORTCODE       = process.env.MPESA_SHORTCODE
const CALLBACK_URL    = process.env.MPESA_CALLBACK_URL
const VALIDATION_URL  = process.env.MPESA_VALIDATION_URL  // optional


// ─── Auth ─────────────────────────────────────────────────────────────────────

/**
 * Fetches a short-lived OAuth access token from Safaricom.
 * Tokens are valid for 1 hour — cache at the call-site if you need to reduce
 * roundtrips (e.g. store in Firestore with an `expiresAt` field).
 *
 * @returns {Promise<string>} Bearer access token
 */
export async function getAccessToken() {
  const credentials = Buffer.from(`${CONSUMER_KEY}:${CONSUMER_SECRET}`).toString('base64')

  const { data } = await axios.get(`${BASE_URL}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${credentials}` },
  })

  if (!data.access_token) throw new Error('M-Pesa auth failed — no token in response')
  return data.access_token
}


// ─── C2B URL Registration ─────────────────────────────────────────────────────

/**
 * Registers your Confirmation and (optional) Validation URLs with Safaricom.
 * Only needs to be called ONCE per shortcode per environment — re-registration
 * is safe but unnecessary. Consider calling this from a one-off admin script or
 * a Firebase callable function rather than on every deploy.
 *
 * ResponseType:
 *  - "Completed"  → Safaricom confirms all valid transactions automatically
 *  - "Cancelled"  → Safaricom cancels transactions that miss your Validation URL
 *
 * @returns {Promise<Object>} Safaricom registration response
 */
export async function registerC2BUrls() {
  const token = await getAccessToken()

  const payload = {
    ShortCode:        SHORTCODE,
    ResponseType:     'Completed',                // or 'Cancelled' if using validation
    ConfirmationURL:  CALLBACK_URL,
    ValidationURL:    VALIDATION_URL || CALLBACK_URL,
  }

  const { data } = await axios.post(
    `${BASE_URL}/mpesa/c2b/v1/registerurl`,
    payload,
    { headers: { Authorization: `Bearer ${token}` } },
  )

  return data
}


// ─── Callback Parsing ─────────────────────────────────────────────────────────

/**
 * Normalises a raw Safaricom C2B callback body into a clean remittance object
 * ready to be written to Firestore / Firebase Data Connect.
 *
 * Safaricom sends slightly different shapes for Paybill vs Till — this handles both.
 *
 * @param {Object} body - Raw request body from the Safaricom POST callback
 * @returns {{
 *   transactionId:  string,   // Safaricom M-Pesa receipt number (e.g. RGH2410XXXX)
 *   phoneNumber:    string,   // Paying customer MSISDN (2547XXXXXXXX)
 *   amount:         number,   // KES amount paid
 *   accountRef:     string,   // Bill ref / account number entered by customer
 *   shortcode:      string,   // Business shortcode that received the payment
 *   timestamp:      string,   // ISO 8601 transaction time
 *   rawBody:        Object,   // Original callback preserved for auditing
 * }}
 */
export function parseC2BCallback(body) {
  return {
    transactionId: body.TransID           ?? body.TransactionID   ?? '',
    phoneNumber:   body.MSISDN            ?? body.PhoneNumber      ?? '',
    amount:        Number(body.TransAmount ?? body.Amount          ?? 0),
    accountRef:    body.BillRefNumber     ?? body.AccountReference ?? '',
    shortcode:     body.BusinessShortCode ?? body.ShortCode        ?? SHORTCODE,
    timestamp:     parseTimestamp(body.TransTime ?? body.Timestamp ?? ''),
    rawBody:       body,
  }
}

/**
 * Converts Safaricom's YYYYMMDDHHmmss timestamp string to ISO 8601.
 * Falls back to current time if the string is missing or malformed.
 *
 * @param {string} ts - e.g. "20240315143022"
 * @returns {string} ISO 8601 string
 */
function parseTimestamp(ts) {
  if (!ts || ts.length < 14) return new Date().toISOString()
  const [Y, Mo, D, H, Mi, S] = [
    ts.slice(0, 4), ts.slice(4, 6),  ts.slice(6, 8),
    ts.slice(8, 10), ts.slice(10, 12), ts.slice(12, 14),
  ]
  return new Date(`${Y}-${Mo}-${D}T${H}:${Mi}:${S}+03:00`).toISOString()
}