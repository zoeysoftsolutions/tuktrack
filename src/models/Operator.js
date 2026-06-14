// src/models/Operator.js

export class Operator {
  constructor(data = {}) {
    // Core Personal Profile (Postgres Table Fields)
    this.id = data.id || ''; // Primary Key / UUID
    this.name = data.name || '';
    this.phone = data.phone || '';
    this.nationalId = Number(data.nationalId) || null;
    this.image = data.image || 'https://via.placeholder.com/150';

    // Regulatory Compliance Credentials
    this.licenseNumber = data.licenseNumber || '';
    this.licenseStatus = data.licenseStatus || 'Inactive'; // Active, Expired, Suspended
    this.licenseExpiry = data.licenseExpiry || ''; // YYYY-MM-DD

    // Relational Binding (Foreign Key)
    this.assignedPlate = data.assignedPlate || null; // Maps to Rickshaw.plate
  }

  /* ─── Domain Computed Getters ─── */

  get isPermitExpired() {
    if (!this.licenseExpiry) return true;
    return new Date(this.licenseExpiry) < new Date();
  }

  get hasActiveAssignment() {
    return this.assignedPlate !== null && this.assignedPlate.trim() !== '';
  }
}