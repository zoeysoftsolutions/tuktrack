import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
  listRemittancesByRickshawAndDateRange,
  listAllRemittancesInDateRange,
  getTodayRemittances,
  getRemittanceShortfalls,
  getActiveScheduleForDate,
  listAllRemittanceSchedules,
  listWaiversByRickshaw,
  createRemittance,
  updateRemittance,
  deleteRemittance,
  createRemittanceSchedule,
  updateRemittanceSchedule,
  expireRemittanceSchedule,
  createRemittanceWaiver,
  listAllExpenses,
  listExpensesByRickshaw,
  createExpense,
  deleteExpense
} from '../generated/dataconnect';

export const useFinanceStore = defineStore('finance', () => {
  const remittances = ref([]);
  const shortfalls = ref([]);
  const activeSchedules = ref([]);
  const waivers = ref([]);
  const expenses = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const clearError = () => error.value = null;

  // --- REMITTANCES ---
  const fetchTodayRemittances = async (todayString) => {
    loading.value = true;
    clearError();
    try {
      const res = await getTodayRemittances({ today: todayString });
      remittances.value = res.data.remittances;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchShortfalls = async (startDate, endDate) => {
    try {
      const res = await getRemittanceShortfalls({ startDate, endDate });
      // Map out structural anomalies safely over calculated array fields
      shortfalls.value = res.data.remittances.filter(
        item => item.amountPaid < item.expectedAmount
      );
    } catch (err) {
      error.value = err.message;
    }
  };

  const logRemittance = async (payload) => {
    loading.value = true;
    try {
      await createRemittance(payload);
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // --- SCHEDULES & SYSTEM STRATEGIES ---
  const fetchSchedules = async () => {
    try {
      const res = await listAllRemittanceSchedules();
      activeSchedules.value = res.data.remittanceSchedules;
    } catch (err) {
      error.value = err.message;
    }
  };

  const establishScheduleRule = async (payload) => {
    try {
      await createRemittanceSchedule(payload);
      await fetchSchedules();
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  };

  // --- WAIVERS ---
  const fetchRickshawWaivers = async (plateNumber) => {
    try {
      const res = await listWaiversByRickshaw({ plateNumber });
      waivers.value = res.data.remittanceWaivers;
    } catch (err) {
      error.value = err.message;
    }
  };

  const grantWaiver = async (plateNumber, waiverDate, reason) => {
    try {
      await createRemittanceWaiver({ rickshawPlateNumber: plateNumber, waiverDate, reason });
      await fetchRickshawWaivers(plateNumber);
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  };

  // --- EXPENSES ---
  const fetchAllExpenses = async () => {
    loading.value = true;
    try {
      const res = await listAllExpenses();
      expenses.value = res.data.expenses;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const logExpense = async (payload) => {
    try {
      await createExpense(payload);
      await fetchAllExpenses();
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  };

  return {
    remittances,
    shortfalls,
    activeSchedules,
    waivers,
    expenses,
    loading,
    error,
    fetchTodayRemittances,
    fetchShortfalls,
    logRemittance,
    fetchSchedules,
    establishScheduleRule,
    fetchRickshawWaivers,
    grantWaiver,
    fetchAllExpenses,
    logExpense
  };
});