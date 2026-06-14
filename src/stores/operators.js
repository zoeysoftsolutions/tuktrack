import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
  getOperatorById,
  listAllOperators,
  listOperatorsByActivityStatus,
  getOperatorWithCurrentAssignment,
  getActiveAssignmentForRickshaw,
  getAssignmentHistoryForRickshaw,
  getActiveAssignmentForOperator,
  createOperator,
  updateOperator,
  updateOperatorAvatar,
  updateOperatorLicenseDocument,
  renewOperatorLicense,
  deactivateOperator,
  reactivateOperator,
  deleteOperator,
  createAssignment,
  endAssignment,
  updateAssignmentStartDate,
  deleteAssignment
} from '../generated/dataconnect';

export const useOperatorStore = defineStore('operators', () => {
  const operators = ref([]);
  const currentOperator = ref(null);
  const activeAssignments = ref([]);
  const historicalAssignments = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const clearError = () => error.value = null;

  // --- OPERATOR QUERIES ---
  const fetchOperatorById = async (id) => {
    loading.value = true;
    clearError();
    try {
      const res = await getOperatorById({ id });
      currentOperator.value = res.data.operator;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchAllOperators = async () => {
    loading.value = true;
    clearError();
    try {
      const res = await listAllOperators();
      operators.value = res.data.operators;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchOperatorsByActivity = async (isActive) => {
    loading.value = true;
    clearError();
    try {
      const res = await listOperatorsByActivityStatus({ isActive });
      operators.value = res.data.operators;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  const fetchOperatorProfileWithAssignment = async (id) => {
    loading.value = true;
    clearError();
    try {
      const res = await getOperatorWithCurrentAssignment({ id });
      currentOperator.value = res.data.operator;
    } catch (err) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  };

  // --- ASSIGNMENT QUERIES ---
  const fetchActiveRickshawAssignment = async (plateNumber) => {
    try {
      const res = await getActiveAssignmentForRickshaw({ plateNumber });
      activeAssignments.value = res.data.assignments;
    } catch (err) {
      error.value = err.message;
    }
  };

  const fetchRickshawAssignmentHistory = async (plateNumber) => {
    try {
      const res = await getAssignmentHistoryForRickshaw({ plateNumber });
      historicalAssignments.value = res.data.assignments;
    } catch (err) {
      error.value = err.message;
    }
  };

  // --- MUTATIONS ---
  const registerOperator = async (payload) => {
    loading.value = true;
    try {
      await createOperator(payload);
      await fetchAllOperators();
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const updateOperatorProfile = async (payload) => {
    try {
      await updateOperator(payload);
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  };

  const setOperatorStatus = async (id, activate = true) => {
    try {
      if (activate) await reactivateOperator({ id });
      else await deactivateOperator({ id });
      
      const op = operators.value.find(o => o.id === id);
      if (op) op.isActive = activate;
    } catch (err) {
      error.value = err.message;
    }
  };

  // --- ASSIGNMENT ENGINE OPERATIONS ---
  const deployOperatorToRickshaw = async (operatorId, rickshawPlateNumber, startDate) => {
    loading.value = true;
    try {
      await createAssignment({ operatorId, rickshawPlateNumber, startDate });
    } catch (err) {
      error.value = err.message;
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const terminateDeployment = async (id, endDate) => {
    try {
      await endAssignment({ id, endDate });
    } catch (err) {
      error.value = err.message;
      throw err;
    }
  };

  return {
    operators,
    currentOperator,
    activeAssignments,
    historicalAssignments,
    loading,
    error,
    fetchOperatorById,
    fetchAllOperators,
    fetchOperatorsByActivity,
    fetchOperatorProfileWithAssignment,
    fetchActiveRickshawAssignment,
    fetchRickshawAssignmentHistory,
    registerOperator,
    updateOperatorProfile,
    setOperatorStatus,
    deployOperatorToRickshaw,
    terminateDeployment
  };
});