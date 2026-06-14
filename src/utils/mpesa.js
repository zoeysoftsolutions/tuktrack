/**
 * TukTrack M-Pesa SMS Parser + Business Logic
 */

/**
 * Parses raw text blocks or standard M-Pesa confirmation SMS patterns
 * to extract Transaction ID, Amount, Sender Phone Number, and Name parameters.
 * * Example text block format:
 * "XYZ1234567 Confirmed. KSh4,500.00 paid to TukTrack Assets on 10/6/26. From 0712345678 - JOHN DOE."
 * * @param {string} smsText 
 * @returns {Object} Extracted variables layout properties matching Remittance inputs.
 */
export function parseMpesaMessage(smsText) {
  const result = {
    transactionId: '',
    amountPaid: 0,
    senderPhoneNumber: '',
    senderName: '',
    error: null
  };

  if (!smsText || typeof smsText !== 'string') {
    result.error = 'Invalid text input';
    return result;
  }

  try {
    // 1. Match Confirmation Transaction Code (Starts with 10 alphabetic chars/digits at boundary)
    const txMatch = smsText.match(/^([A-Z0-9]{10})\b/i);
    if (txMatch) result.transactionId = txMatch[1].toUpperCase();

    // 2. Match Currency Amount Pattern (Supports commas like KSh4,500.00 or KSh 350)
    const amountMatch = smsText.match(/KSh\s*([\d,]+\.?\d*)/i);
    if (amountMatch) {
      result.amountPaid = parseFloat(amountMatch[1].replace(/,/g, ''));
    }

    // 3. Match Sender Phone Target (Standard Kenyan structural patterns)
    const phoneMatch = smsText.match(/(07\d{8}|01\d{8}|254\d{9})/);
    if (phoneMatch) result.senderPhoneNumber = phoneMatch[1];

    // 4. Fallback guess for Sender Name if formatting matches standard "... From phone - NAME."
    const individualNamePattern = smsText.match(/From\s+[\d\s-]+\s+([A-Z\s]+)(?=\.)/i);
    if (individualNamePattern) {
      result.senderName = individualNamePattern[1].trim();
    }
  } catch (err) {
    result.error = 'Failed to successfully resolve standard fields.';
  }

  return result;
}

/**
 * Parse an M-Pesa SMS string.
 * Supports incoming (received) and outgoing (sent) formats.
 * Returns { txCode, amount, date, type } or null if unrecognised.
 */
export function parseMpesaSms(sms) {
  if (!sms) return null
  const text = sms.trim()

  // Transaction code — 10-char alphanumeric at start
  const txMatch = text.match(/^([A-Z0-9]{10})\b/)
  const txCode = txMatch ? txMatch[1] : null

  // Amount — Ksh / KES / Kes followed by digits
  const amountMatch = text.match(/(?:Ksh|KES|Kes)\s?([\d,]+(?:\.\d{1,2})?)/)
  const amount = amountMatch ? parseFloat(amountMatch[1].replace(/,/g, '')) : null

  // Date — DD/MM/YY or DD/MM/YYYY
  const dateMatch = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/)
  let date = null
  if (dateMatch) {
    const [, dd, mm, yy] = dateMatch
    const year = yy.length === 2 ? `20${yy}` : yy
    date = `${year}-${mm.padStart(2, '0')}-${dd.padStart(2, '0')}`
  }

  // Direction
  const isIncoming = /You have received/i.test(text)
  const isOutgoing = /sent to/i.test(text)
  const type = isIncoming ? 'incoming' : isOutgoing ? 'outgoing' : 'unknown'

  if (!amount) return null
  return { txCode, amount, date, type }
}

/**
 * Determine the expected remittance for a given date.
 * @param {string} dateStr  ISO date string YYYY-MM-DD
 * @param {number} dailyRate  Full daily remittance amount
 * @param {string[]} holidays  Array of ISO date strings that are public holidays
 * @returns {number} expected amount
 */
export function expectedRemittance(dateStr, dailyRate, holidays = []) {
  const date = new Date(dateStr + 'T00:00:00')
  const dow = date.getDay() // 0 = Sunday

  if (dow === 0) return 0                          // Sunday — no remittance
  if (holidays.includes(dateStr)) return dailyRate / 2  // Holiday — half
  return dailyRate                                  // Normal day — full
}

/**
 * Compute deficit / surplus.
 * @param {number} paid
 * @param {number} expected
 * @returns {{ deficit: number, surplus: number }}
 */
export function computeBalance(paid, expected) {
  const diff = paid - expected
  return {
    deficit: diff < 0 ? Math.abs(diff) : 0,
    surplus: diff > 0 ? diff : 0,
  }
}

/**
 * Format a number as Kenyan Shillings.
 */
export function formatKES(amount) {
  return `Ksh ${Number(amount).toLocaleString('en-KE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

/**
 * Return today's date as YYYY-MM-DD.
 */
export function todayISO() {
  return new Date().toISOString().slice(0, 10)
}

