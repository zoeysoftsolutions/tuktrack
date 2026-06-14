// functions/src/mpesaC2BCallback.js
// Firebase HTTPS Cloud Function — receives Safaricom C2B payment confirmations
// and writes normalised remittance records to Firestore.

import { onRequest } from 'firebase-functions/v2/https'
import { getFirestore, FieldValue } from 'firebase-admin/firestore'
import { parseC2BCallback } from './services/mpesa.js'

const db = getFirestore()

/**
 * POST  /mpesaC2BCallback
 *
 * Safaricom POSTs a JSON body to this URL when a customer pays via
 * the registered paybill/till. We parse it, persist it, and respond
 * with the required Safaricom ACK within the 5-second timeout window.
 *
 * Firestore path:  remittances/{transactionId}
 *
 * The function is intentionally kept simple — heavy processing (e.g.
 * reconciling against an operator's daily target) should be done in a
 * separate Firestore-triggered function so this one stays fast.
 */
export const mpesaC2BCallback = onRequest(
  {
    region: 'us-central1',  // change to your preferred region
    timeoutSeconds: 10,
    memory: '256MiB',
  },
  async (req, res) => {
    // 1. Safaricom only sends POST — reject everything else
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' })
    }

    try {
      const remittance = parseC2BCallback(req.body)

      // 2. Basic sanity check before writing
      if (!remittance.transactionId || !remittance.amount) {
        console.warn('mpesaC2BCallback: incomplete payload', req.body)
        return res.status(400).json({ ResultCode: 1, ResultDesc: 'Invalid payload' })
      }

      // 3. Idempotent write — transactionId is the document key so
      //    duplicate callbacks from Safaricom are safely ignored.
      await db.collection('remittances').doc(remittance.transactionId).set(
        {
          ...remittance,
          status:    'confirmed',
          source:    'mpesa_c2b',
          createdAt: FieldValue.serverTimestamp(),
        },
        { merge: true },   // merge so a retry doesn't overwrite manual edits
      )

      console.info(`mpesaC2BCallback: recorded ${remittance.transactionId} — KES ${remittance.amount}`)

      // 4. Safaricom requires this exact ACK shape within 5 seconds
      return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' })

    } catch (error) {
      console.error('mpesaC2BCallback error:', error)

      // Still return 200 with ResultCode 0 — if we return an error status
      // Safaricom will retry repeatedly, flooding the function.
      return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' })
    }
  },
)


/**
 * POST  /mpesaC2BValidate  (optional)
 *
 * Only active if you enabled Validation on your shortcode via registerC2BUrls().
 * Allows you to reject individual transactions before Safaricom confirms them
 * (e.g. unknown account references). Return ResultCode 0 to accept, 1 to reject.
 */
export const mpesaC2BValidate = onRequest(
  {
    region: 'us-central1',
    timeoutSeconds: 10,
    memory: '256MiB',
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      return res.status(405).json({ error: 'Method not allowed' })
    }

    try {
      const { BillRefNumber, TransAmount, MSISDN } = req.body

      // ── Your validation logic here ──────────────────────────────────────────
      // Example: reject payments with an unrecognised account reference
      // const operatorExists = await db.collection('operators')
      //   .where('accountRef', '==', BillRefNumber).limit(1).get()
      // if (operatorExists.empty) {
      //   return res.status(200).json({ ResultCode: 1, ResultDesc: 'Unknown account' })
      // }
      // ────────────────────────────────────────────────────────────────────────

      console.info(`mpesaC2BValidate: accepting ${BillRefNumber} — KES ${TransAmount} from ${MSISDN}`)
      return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' })

    } catch (error) {
      console.error('mpesaC2BValidate error:', error)
      return res.status(200).json({ ResultCode: 0, ResultDesc: 'Accepted' })
    }
  },
)