import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
  // Global state for active toast notifications
  const toasts = ref([])

  /**
   * Adds a new toast to the global queue and schedules its removal
   * @param {string} message - The text to display
   * @param {string} type - 'success' | 'error' | 'info' | 'warning'
   * @param {number} duration - Time in milliseconds before it dismisses
   */
  function addToast(message, type = 'success', duration = 3000) {
    const id = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString()
    
    // Push new toast to the top or bottom of the stack
    toasts.value.push({ id, message, type })

    // Auto-remove after duration expires
    setTimeout(() => {
      removeToast(id)
    }, duration)
  }

  /**
   * Manually removes a specific toast from the queue by ID
   * @param {string} id 
   */
  function removeToast(id) {
    toasts.value = toasts.value.filter(toast => toast.id !== id)
  }

  return {
    toasts,
    addToast,
    removeToast
  }
})