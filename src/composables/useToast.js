import { useUiStore } from '../stores/ui'

/**
 * Composable to trigger global toast notifications from any component.
 */
export function useToast() {
  const uiStore = useUiStore()

  /**
   * Display a success toast
   * @param {string} message 
   * @param {number} [duration=3000] 
   */
  const success = (message, duration = 3000) => {
    uiStore.addToast(message, 'success', duration)
  }

  /**
   * Display an error toast
   * @param {string} message 
   * @param {number} [duration=4000] 
   */
  const error = (message, duration = 4000) => {
    uiStore.addToast(message, 'error', duration)
  }

  /**
   * Display an informational toast
   * @param {string} message 
   * @param {number} [duration=3000] 
   */
  const info = (message, duration = 3000) => {
    uiStore.addToast(message, 'info', duration)
  }

  /**
   * Display a warning toast
   * @param {string} message 
   * @param {number} [duration=3500] 
   */
  const warning = (message, duration = 3500) => {
    uiStore.addToast(message, 'warning', duration)
  }

  return {
    success,
    error,
    info,
    warning
  }
}