<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Service & Repair Logs</h2>
        <p class="text-sm text-gray-400">Track vehicle maintenance, monitor workshop overhead, and log active mechanical or electrical issues.</p>
      </div>
      
      <button 
        @click="openAddServiceModal"
        class="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors self-start sm:self-auto shadow-sm"
      >
        <Plus class="w-4 h-4" />
        <span>Log Maintenance Record</span>
      </button>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-amber-400/90 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">In Workshop</span>
          <Wrench class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-white">{{ stats.inProgress }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-blue-400/90 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Scheduled Servicing</span>
          <Calendar class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-white">{{ stats.scheduled }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-emerald-400/90 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Resolved (Month)</span>
          <CheckCircle2 class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-emerald-400">{{ stats.completed }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-gray-400 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Total Expenses</span>
          <Banknote class="w-4 h-4 text-gray-500" />
        </div>
        <p class="text-2xl font-bold font-mono text-teal-400">{{ formatCurrency(stats.totalCost) }}</p>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="relative">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
        <input 
          type="text" 
          v-model="filters.search" 
          placeholder="Search by issue description or parts..." 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <select 
          v-model="filters.rickshawId" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Fleet Vehicles</option>
          <option 
            v-for="rickshaw in rickshawsStore.rickshaws" 
            :key="rickshaw.id" 
            :value="rickshaw.id"
          >
            {{ rickshaw.plateNumber }}
          </option>
        </select>
      </div>

      <div>
        <select 
          v-model="filters.status" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Service States</option>
          <option value="Scheduled">Scheduled</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div v-if="loading" class="p-12 text-center text-gray-500 space-y-3">
        <Loader2 class="w-8 h-8 animate-spin text-teal-500 mx-auto" />
        <p class="text-sm font-mono">Loading workshop logs from PostgreSQL schema layers...</p>
      </div>

      <div v-else-if="filteredLogs.length === 0" class="p-12 text-center text-gray-500">
        <p class="text-sm">No maintenance or service tickets match the specified filtering parameters.</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-6 py-3.5">Log Date</th>
              <th class="px-6 py-3.5">Vehicle Target</th>
              <th class="px-6 py-3.5">Issue & Maintenance Task</th>
              <th class="px-6 py-3.5">Service Provider / Garage</th>
              <th class="px-6 py-3.5 text-right">Incurred Cost</th>
              <th class="px-6 py-3.5 text-center">Status</th>
              <th class="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr 
              v-for="log in filteredLogs" 
              :key="log.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-400">
                {{ log.date }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap font-mono text-xs text-teal-400 tracking-wider font-semibold">
                {{ log.plateNumber }}
              </td>
              <td class="px-6 py-4 max-w-xs">
                <div class="flex flex-col">
                  <span class="font-medium text-gray-200 line-clamp-1">{{ log.description }}</span>
                  <span class="text-xs text-gray-500 mt-0.5 font-sans">Parts: {{ log.partsReplaced || 'None' }}</span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-gray-300 text-sm">
                {{ log.mechanicLocation || 'Main Workshop' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right font-mono font-semibold text-gray-200">
                {{ formatCurrency(log.cost) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span 
                  :class="[
                    'text-xs px-2.5 py-1 rounded-full font-medium inline-block',
                    log.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    log.status === 'In Progress' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                  ]"
                >
                  {{ log.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-gray-400">
                <div class="flex items-center justify-end gap-3">
                  <button 
                    v-if="log.status !== 'Completed'"
                    @click="markAsResolved(log)"
                    class="p-1 hover:text-emerald-400 transition-colors" 
                    title="Mark Completed"
                  >
                    <CheckCircle2 class="w-4 h-4" />
                  </button>
                  <button 
                    @click="editLogRecord(log)"
                    class="p-1 hover:text-teal-400 transition-colors" 
                    title="Edit Record"
                  >
                    <Edit class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRickshawStore } from '@/stores/rickshaws'
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/format'
import { 
  Plus, Wrench, Calendar, CheckCircle2, 
  Banknote, Search, Loader2, Edit 
} from 'lucide-vue-next'

const rickshawsStore = useRickshawStore()
const toast = useToast()

const loading = ref(false)

const filters = ref({
  search: '',
  rickshawId: '',
  status: ''
})

// Simulated production PostgreSQL maintenance log tracking architecture
const mockServiceLogs = ref([
  { id: 'srv1', date: '2026-06-10', plateNumber: 'KTWC 456Z', description: 'Complete engine oil swap and valve tuning', partsReplaced: 'Shell Helix 4T, Intake Valve Gasket', mechanicLocation: 'Apex Auto Garage', cost: 3200, status: 'Completed' },
  { id: 'srv2', date: '2026-06-11', plateNumber: 'KTWA 123X', description: 'Brake pad failure and drum machining setup', partsReplaced: 'Front Brake Shoes, Return Springs', mechanicLocation: 'Central Tuk Repairs', cost: 1800, status: 'In Progress' },
  { id: 'srv3', date: '2026-06-15', plateNumber: 'KTWB 987Y', description: 'Routine 5,000km mechanical system clearance check', partsReplaced: '', mechanicLocation: 'Main Workshop Terminal', cost: 1200, status: 'Scheduled' }
])

// Filtering Compute Engine
const filteredLogs = computed(() => {
  return mockServiceLogs.value.filter(log => {
    if (filters.value.rickshawId) {
      const targetVehicle = rickshawsStore.rickshaws.find(r => r.id === filters.value.rickshawId)
      if (targetVehicle && log.plateNumber !== targetVehicle.plateNumber) return false
    }

    if (filters.value.status && log.status !== filters.value.status) return false

    if (filters.value.search) {
      const matchQuery = filters.value.search.toLowerCase()
      return log.description.toLowerCase().includes(matchQuery) || 
             (log.partsReplaced && log.partsReplaced.toLowerCase().includes(matchQuery))
    }

    return true
  })
})

// Aggregated Summary Computation Module
const stats = computed(() => {
  let inProgress = 0
  let scheduled = 0
  let completed = 0
  let totalCost = 0

  mockServiceLogs.value.forEach(log => {
    totalCost += log.cost
    if (log.status === 'In Progress') inProgress++
    else if (log.status === 'Scheduled') scheduled++
    else if (log.status === 'Completed') completed++
  })

  return { inProgress, scheduled, completed, totalCost }
})

function openAddServiceModal() {
  toast.info('Initializing workspace maintenance ticket configuration portal.')
}

function editLogRecord(log) {
  toast.info(`Editing mechanical record logs for active sheet item: ${log.id}`)
}

function markAsResolved(log) {
  log.status = 'Completed'
  toast.success(`Vehicle log configuration updated. Asset ${log.plateNumber} flag set to operational state.`)
}
</script>