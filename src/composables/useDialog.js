import { ref, computed } from 'vue'

/**
 * A reusable composable for managing individual modal overlay instances.
 * Supports dynamic titles, optional context payloads, and programmatic close.
 *
 * Typical usage
 * -------------
 *   const dialog = useDialog()
 *
 *   // open with a title and an optional data object
 *   dialog.open({ id: 3, plate: 'KDA 001A' }, 'Edit Rickshaw')
 *
 *   // close from anywhere — e.g. after a successful mutation
 *   dialog.close()
 *
 * Binding to DialogShell
 * ----------------------
 *   <DialogShell
 *     :is-open="dialog.isOpen.value"
 *     :title="dialog.title.value"
 *     @close="dialog.close"
 *   >
 *     ...
 *   </DialogShell>
 */
export function useDialog() {
  const isOpen  = ref(false)
  const payload = ref(null)
  const title   = ref('Dialog')

  /**
   * Opens the dialog, sets its heading, and optionally binds a context object.
   *
   * @param {any}    [data=null]      - Active record to work with (e.g. operator row).
   * @param {string} [label='Dialog'] - Title shown in the dialog header.
   */
  const open = (data = null, label = 'Dialog') => {
    payload.value = data
    title.value   = label
    isOpen.value  = true
  }

  /**
   * Closes the dialog and clears cached state.
   * Safe to call directly from a parent view after a successful submission:
   *   const dialog = useDialog()
   *   await saveRecord()
   *   dialog.close()
   */
  const close = () => {
    isOpen.value = false
    // Delay clearing payload/title so exit animations finish cleanly
    setTimeout(() => {
      payload.value = null
      title.value   = 'Dialog'
    }, 200)
  }

  return {
    isOpen,
    payload: computed(() => payload.value),
    title:   computed(() => title.value),
    open,
    close
  }
}