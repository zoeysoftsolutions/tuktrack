// src/models/Remittance.js

export class Remittance {
  constructor(data = {}) {
    this.id = data.id || ''; // Transaction UUID (Primary Key)
    this.plate = data.plate || ''; // Relational Foreign Key link to Rickshaw
    this.driverId = data.driverId || ''; // Relational Foreign Key link to Operator
    this.date = data.date || ''; // YYYY-MM-DD
    
    this.amountExpected = Number(data.amountExpected) || 0; // Target rate (e.g., 3000)
    this.amountPaid = Number(data.amountPaid) || 0; // Actual cash submitted
    
    this.paymentChannel = data.paymentChannel || 'M-Pesa'; // M-Pesa, Cash, Bank
    this.referenceCode = data.referenceCode || null; // M-Pesa Code (e.g., RFA1234XYZ)
    this.notes = data.notes || '';
  }

  /* ─── Domain Computed Getters ─── */

  get deficit() {
    const diff = this.amountExpected - this.amountPaid;
    return diff > 0 ? diff : 0;
  }

  get surplus() {
    const diff = this.amountPaid - this.amountExpected;
    return diff > 0 ? diff : 0;
  }

  get isFullySettled() {
    return this.amountPaid >= this.amountExpected;
  }
}