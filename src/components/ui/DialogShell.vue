<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      @click.self="handleClose"
    >
      <div
        class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-[90vw] sm:max-w-[75vw] lg:max-w-[60vw] shadow-xl overflow-hidden transform transition-all"
      >

        <!-- Header -->
        <div class="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
          <h3 class="text-lg font-semibold text-white">{{ title }}</h3>
          <button
            @click="handleClose"
            class="p-1.5 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Body: grows with content, scrolls only when it would overflow -->
        <div class="p-6 overflow-y-auto max-h-[75vh] text-sm text-gray-300">
          <slot />
        </div>

        <!-- Footer actions (optional slot) -->
        <div
          v-if="$slots.actions"
          class="px-6 py-4 bg-gray-950/50 border-t border-gray-800 flex items-center justify-end gap-3"
        >
          <slot name="actions" />
        </div>

      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { X } from 'lucide-vue-next'

const props = defineProps({
  isOpen:  { type: Boolean, required: true },
  /**
   * Dialog heading. Pass a different string from each calling component
   * to give every dialog its own context-aware title.
   * e.g. "Add Rickshaw", "Edit Operator", "Confirm Delete"
   */
  title:   { type: String, default: 'Dialog' }
})

const emit = defineEmits(['close'])

/**
 * Central close handler — used by both the × button and the backdrop click.
 * Also called via the exposed `close()` method so parent components can
 * trigger dismissal programmatically (e.g. after a successful form submit).
 */
function handleClose() {
  emit('close')
}

/**
 * Expose close() so a parent can hold a template ref and call:
 *   dialogRef.value.close()
 *
 * Useful when the calling view wants to close the dialog on success
 * without the user manually clicking × or the backdrop.
 */
defineExpose({ close: handleClose })
</script>