// src/models/Expense.js

export class Expense {
  constructor(data = {}) {
    this.id = data.id || ''; // Expense UUID (Primary Key)
    this.plate = data.plate || null; // Optional Foreign Key link (null = general overhead)
    this.driverId = data.driverId || null; // Optional Operator link (e.g., if driver was reimbursed)
    this.date = data.date || ''; // YYYY-MM-DD
    
    this.category = data.category || 'General'; // Fuel, Spare Parts, Breakdown, NTSA, Insurance, Overhead
    this.description = data.description || '';
    this.amount = Number(data.amount) || 0; // Total cost in KSh
    this.merchant = data.merchant || ''; // e.g., "Mwala Garage", "Shell Nyahururu"
    this.referenceCode = data.referenceCode || null; // Receipt tracking code
  }

  /* ─── Domain Computed Getters ─── */
  
  get isAssetSpecific() {
    return this.plate !== null && this.plate.trim() !== '';
  }
}