/**
 * Formats a number into Kenyan Shillings (KSh) currency display.
 * @param {number} amount 
 * @returns {string}
 */
export function formatCurrency(amount) {
  if (amount === undefined || amount === null) return 'KSh 0.00';
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 2
  }).format(amount).replace('KES', 'KSh');
}

/**
 * Formats standard Date strings into human-readable local dates.
 * @param {string|Date} dateString 
 * @returns {string}
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  return new Intl.NumberFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(date);
}

/**
 * Standardizes Kenyan phone numbers to a consistent formats (e.g., 0712345678 or +254...).
 * @param {string} phone 
 * @returns {string}
 */
export function sanitizePhoneNumber(phone) {
  if (!phone) return '';
  let cleaned = phone.replace(/\D/g, ''); // Remove non-digits
  if (cleaned.startsWith('254') && cleaned.length === 12) {
    return `0${cleaned.substring(3)}`;
  }
  if (cleaned.startsWith('0') && cleaned.length === 10) {
    return cleaned;
  }
  return phone; // Return original if pattern mismatch
}