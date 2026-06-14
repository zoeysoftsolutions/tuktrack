<template>
  <div 
    :class="[
      'flex items-start gap-3 p-4 rounded-xl border shadow-lg max-w-sm w-full bg-gray-900 text-sm transition-all duration-300',
      typeStyles[type].border
    ]"
    role="alert"
  >
    <div :class="['mt-0.5 rounded-md p-1 bg-gray-800', typeStyles[type].iconColor]">
      <component :is="typeStyles[type].icon" class="w-4 h-4" />
    </div>

    <div class="flex-grow text-gray-200 font-medium pt-0.5">
      {{ message }}
    </div>

    <button 
      @click="$emit('close')" 
      class="text-gray-500 hover:text-gray-300 transition-colors p-0.5 rounded"
    >
      <X class="w-3.5 h-3.5" />
    </button>
  </div>
</template>

<script setup>
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-vue-next'

defineProps({
  message: { type: String, required: true },
  type: { type: String, default: 'success' }
})

defineEmits(['close'])

const typeStyles = {
  success: {
    border: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
    icon: CheckCircle2
  },
  error: {
    border: 'border-rose-500/20',
    iconColor: 'text-rose-400',
    icon: AlertCircle
  },
  info: {
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    icon: Info
  },
  warning: {
    border: 'border-amber-500/20',
    iconColor: 'text-amber-400',
    icon: AlertTriangle
  }
}
</script>