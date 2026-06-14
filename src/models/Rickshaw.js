// src/models/Rickshaw.js

export class Rickshaw {
  constructor(data = {}) {
    // Core Identity Records
    this.plate = data.plate || '';
    this.chassis = data.chassis || '';
    this.logBook = data.logBook || '';
    this.image = data.image || '';
    this.driverId = data.driverId || null; // Relational Foreign Key link
    this.status = data.status || 'Inactive'; // Active, Maintenance, Inactive

    // Purchase & Operational Onboarding Profile
    this.purchaseDate = data.purchaseDate || '';
    this.purchasePrice = Number(data.purchasePrice) || 0;
    this.vendor = data.vendor || '';
    this.initialMileage = Number(data.initialMileage) || 0;

    // Underwriting Records
    this.insuranceCompany = data.insuranceCompany || '';
    this.insurancePolicy = data.insurancePolicy || '';
    this.insuranceActive = Boolean(data.insuranceActive);
    this.insuranceExpiry = data.insuranceExpiry || '';

    // Workshop Maintenance Tracking Sub-Ledger
    this.nextService = data.nextService || '';
    this.services = Array.isArray(data.services) 
      ? data.services.map(s => this._instantiateServiceLog(s)) 
      : [];
  }

  // Internal structural builder for the nested collection rows
  _instantiateServiceLog(s) {
    return {
      date: s.date || '',
      category: s.category === 'Unscheduled' ? 'Unscheduled' : 'Scheduled',
      description: s.description || '',
      technician: s.technician || '',
      cost: Number(s.cost) || 0,
      mileage: Number(s.mileage) || 0
    };
  }

  /* ─── Domain Computed Getters (Python-style Properties) ─── */
  
  get isServiceOverdue() {
    if (!this.nextService) return false;
    return new Date(this.nextService) < new Date();
  }

  get totalMaintenanceCost() {
    return this.services.reduce((sum, s) => sum + s.cost, 0);
  }

  get unscheduledBreakdownCount() {
    return this.services.filter(s => s.category === 'Unscheduled').length;
  }
}