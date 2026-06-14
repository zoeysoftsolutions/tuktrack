import { defineStore } from 'pinia';
import { ref } from 'vue';
import { 
  getRickshawByPlate, 
  listAllRickshaws, 
  listRickshawsByStatus, 
  listRickshawsWithCurrentOperator,
  createRickshaw,
  updateRickshaw,
  updateRickshawStatus,
  updateRickshawImage,
  updateRickshawDocument,
  deleteRickshaw
} from '../generated/dataconnect';

export const useRickshawStore = defineStore('rickshaws', () => {
  const rickshaws = ref([]);
  const currentRickshaw = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const clearError = () => error.value = null;

  // --- QUERIES ---
  const fetchRickshawByPlate = async (plateNumber) => {
    loading.value = true;
    clearError();
    try {
      const res = await getRickshawByPlate({ plateNumber });
      currentRickshaw.value = res.data.rickshaw;
    } catch (err) {
      error.value = err.message || 'Failed to fetch rickshaw detail.';
    } finally {
      loading.value = false;
    }
  };

  const fetchAllRickshaws = async () => {
    loading.value = true;
    clearError();
    try {
      const res = await listAllRickshaws();
      rickshaws.value = res.data.rickshaws;
    } catch (err) {
      error.value = err.message || 'Failed to list fleet vehicles.';
    } finally {
      loading.value = false;
    }
  };

  const fetchRickshawsByStatus = async (status) => {
    loading.value = true;
    clearError();
    try {
      const res = await listRickshawsByStatus({ status });
      rickshaws.value = res.data.rickshaws;
    } catch (err) {
      error.value = err.message || 'Failed to filter rickshaws by status.';
    } finally {
      loading.value = false;
    }
  };

  const fetchRickshawsWithOperators = async () => {
    loading.value = true;
    clearError();
    try {
      const res = await listRickshawsWithCurrentOperator();
      rickshaws.value = res.data.rickshaws;
    } catch (err) {
      error.value = err.message || 'Failed to load fleet deployment metrics.';
    } finally {
      loading.value = false;
    }
  };

  // --- MUTATIONS ---
  const registerRickshaw = async (payload) => {
    loading.value = true;
    clearError();
    try {
      await createRickshaw(payload);
      await fetchAllRickshaws(); // Refresh state cache
    } catch (err) {
      error.value = err.message || 'Failed to append vehicle to cluster ledger.';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const modifyRickshawDetails = async (payload) => {
    loading.value = true;
    clearError();
    try {
      await updateRickshaw(payload);
      if (currentRickshaw.value?.plateNumber === payload.plateNumber) {
        await fetchRickshawByPlate(payload.plateNumber);
      }
    } catch (err) {
      error.value = err.message || 'Failed to update asset specifications.';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const changeVehicleStatus = async (plateNumber, status) => {
    loading.value = true;
    clearError();
    try {
      await updateRickshawStatus({ plateNumber, status });
      // Inline state update to keep UI instantaneous
      const vehicle = rickshaws.value.find(r => r.plateNumber === plateNumber);
      if (vehicle) vehicle.status = status;
    } catch (err) {
      error.value = err.message || 'Failed to transition lifecycle state.';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const uploadRickshawImage = async (plateNumber, imageUrl) => {
    try {
      await updateRickshawImage({ plateNumber, imageUrl });
    } catch (err) {
      error.value = err.message;
    }
  };

  const uploadRickshawDocument = async (plateNumber, purchaseDocumentUrl) => {
    try {
      await updateRickshawDocument({ plateNumber, purchaseDocumentUrl });
    } catch (err) {
      error.value = err.message;
    }
  };

  const purgeRickshawRecord = async (plateNumber) => {
    loading.value = true;
    clearError();
    try {
      await deleteRickshaw({ plateNumber });
      rickshaws.value = rickshaws.value.filter(r => r.plateNumber !== plateNumber);
    } catch (err) {
      error.value = err.message || 'Failed to drop asset instance.';
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    rickshaws,
    currentRickshaw,
    loading,
    error,
    fetchRickshawByPlate,
    fetchAllRickshaws,
    fetchRickshawsByStatus,
    fetchRickshawsWithOperators,
    registerRickshaw,
    modifyRickshawDetails,
    changeVehicleStatus,
    uploadRickshawImage,
    uploadRickshawDocument,
    purgeRickshawRecord
  };
});