<template>
  <div class="bg-gray-900 border border-gray-800 rounded-xl shadow-sm overflow-hidden">
    <div v-if="$slots.header" class="px-5 py-4 border-b border-gray-800 flex items-center justify-between">
      <slot name="header" />
    </div>

    <div class="p-5">
      <slot />
    </div>

    <div v-if="$slots.footer" class="px-5 py-4 bg-gray-950/50 border-t border-gray-800 flex items-center justify-end gap-3">
      <slot name="footer" />
    </div>
  </div>
</template>