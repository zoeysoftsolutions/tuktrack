<template>
  <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 shadow-sm relative overflow-hidden">
    <div class="flex items-center justify-between mb-3">
      <span class="text-sm font-medium text-gray-400">{{ title }}</span>
      <div v-if="icon" class="p-2 rounded-lg bg-gray-800 text-gray-300">
        <component :is="icon" class="w-5 h-5" />
      </div>
    </div>

    <div class="flex items-baseline gap-2">
      <span class="text-2xl font-bold text-white tracking-tight">{{ value }}</span>
      
      <span 
        v-if="trend !== undefined" 
        :class="[
          'text-xs font-semibold flex items-center gap-0.5',
          trend >= 0 ? 'text-emerald-400' : 'text-rose-400'
        ]"
      >
        <span>{{ trend >= 0 ? '+' : '' }}{{ trend }}%</span>
        <span v-if="trendLabel" class="text-gray-500 font-normal ml-0.5">{{ trendLabel }}</span>
      </span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  value: { type: [String, Number], required: true },
  icon: { type: [Object, Function], default: null },
  trend: { type: Number, default: undefined },
  trendLabel: { type: String, default: '' }
})
</script>