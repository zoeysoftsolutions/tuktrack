<template>
  <div class="min-h-screen bg-gray-950 text-gray-200 p-8">
    <div class="max-w-4xl mx-auto space-y-8">
      
      <div class="border-b border-gray-800 pb-5">
        <h1 class="text-3xl font-light text-white tracking-wide">System Configuration</h1>
        <p class="text-sm text-gray-400 mt-2">Manage environment variables, regional formats, and import/export application settings via local filesystem.</p>
      </div>

      <section class="bg-gray-900/50 p-6 rounded-xl border border-gray-800 backdrop-blur-sm shadow-xl space-y-5">
        <h2 class="text-lg font-medium text-gray-100 flex items-center gap-3 border-b border-gray-800 pb-3">
          <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
          Data Connect Environment
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Execution Context</label>
            <select 
              v-model="settings.environment" 
              @change="handleEnvChange"
              class="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            >
              <option value="development">Local Emulator (Testing)</option>
              <option value="production">PostgreSQL (Live Production)</option>
            </select>
          </div>
          
          <div class="space-y-2">
            <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider">API Endpoint</label>
            <input 
              type="text" 
              v-model="settings.endpoint" 
              :disabled="settings.environment === 'production'"
              class="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-gray-200 disabled:opacity-50 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
        </div>
      </section>

      <section class="bg-gray-900/50 p-6 rounded-xl border border-gray-800 backdrop-blur-sm shadow-xl space-y-5">
        <h2 class="text-lg font-medium text-gray-100 flex items-center gap-3 border-b border-gray-800 pb-3">
          <svg class="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          Regional Formats
        </h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="space-y-2">
            <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider">Base Currency</label>
            <select 
              v-model="settings.currency"
              class="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500 transition-colors"
            >
              <option value="KES">KES - Kenyan Shilling</option>
              <option value="USD">USD - US Dollar</option>
            </select>
          </div>
        </div>
      </section>

      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-gray-800">
        <div class="flex items-center gap-3 w-full sm:w-auto">
          <button 
            @click="exportConfig" 
            class="flex-1 sm:flex-none px-5 py-2.5 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Export Config
          </button>
          
          <label class="flex-1 sm:flex-none cursor-pointer px-5 py-2.5 text-sm font-medium text-gray-300 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors text-center">
            Import Config
            <input type="file" accept=".json" class="hidden" @change="importConfig" />
          </label>
        </div>

        <button 
          @click="saveToLocal" 
          class="w-full sm:w-auto px-6 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-500 shadow-lg shadow-blue-900/20 transition-all"
        >
          Apply Settings
        </button>
      </div>

    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted } from 'vue';

const settings = reactive({
  environment: 'development',
  endpoint: 'http://127.0.0.1:9399',
  currency: 'KES',
});

// Load immediately applied configurations from memory
onMounted(() => {
  const localConfig = localStorage.getItem('tuktrack_config');
  if (localConfig) Object.assign(settings, JSON.parse(localConfig));
});

const handleEnvChange = () => {
  settings.endpoint = settings.environment === 'production' 
    ? 'https://dataconnect.googleapis.com' 
    : 'http://127.0.0.1:9399';
};

// Apply to local runtime state
const saveToLocal = () => {
  localStorage.setItem('tuktrack_config', JSON.stringify(settings));
};

// File I/O: Export to physical JSON file
const exportConfig = () => {
  const dataStr = JSON.stringify(settings, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = 'tuktrack-config.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// File I/O: Import from physical JSON file
const importConfig = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const parsedConfig = JSON.parse(e.target.result);
      Object.assign(settings, parsedConfig);
      saveToLocal(); // Auto-apply imported config
    } catch (err) {
      alert('Invalid configuration file format. Must be structured JSON.');
    }
  };
  reader.readAsText(file);
  event.target.value = ''; // Reset input
};
</script>