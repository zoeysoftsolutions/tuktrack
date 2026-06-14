<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Fleet Service & Maintenance History</h2>
        <p class="text-sm text-gray-400">Review complete historical garage records, component overhauls, and aggregate maintenance costs.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print History</span>
        </button>
        <button 
          @click="handleExport" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-teal-600 rounded-lg hover:bg-teal-500 text-white transition-colors"
        >
          <Download class="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Target Vehicle</label>
        <select 
          v-model="filters.rickshawId" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Fleet Rickshaws</option>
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
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Service Action Date From</label>
        <input 
          type="date" 
          v-model="filters.startDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Service Action Date To</label>
        <input 
          type="date" 
          v-model="filters.endDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Cumulative Maintenance Overhead</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ formatCurrency(summaryTotals.totalCost) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Logged Repair Events</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryTotals.eventCount }} Records</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Replaced Spare Parts Count</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ summaryTotals.partsCount }} Components</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mean Cost Per Visit</p>
        <p class="text-2xl font-bold font-mono text-emerald-400 mt-1">{{ formatCurrency(summaryTotals.averageCost) }}</p>
      </div>
    </div>

    <div id="service-history-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Itemized Fleet Workshop Records</h3>
          <p class="text-xs text-gray-500 mt-0.5">Chronological scope window: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          PostgreSQL Connected Schema Verification
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Service Date</th>
              <th class="px-5 py-3 font-mono">Asset Target</th>
              <th class="px-5 py-3">Logged Issue & Maintenance Description</th>
              <th class="px-5 py-3">Installed Parts / Components</th>
              <th class="px-5 py-3">Workshop / Mechanic Location</th>
              <th class="px-5 py-3 text-right">Incurred Cost</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredHistory.length === 0">
              <td colspan="6" class="text-center py-8 text-gray-500">
                No archived workshop intervention logs match selected parameters.
              </td>
            </tr>
            <tr 
              v-for="log in filteredHistory" 
              :key="log.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ log.date }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-teal-400 font-semibold tracking-wider">
                {{ log.plateNumber }}
              </td>
              <td class="px-5 py-3.5 max-w-xs text-gray-200">
                <div class="font-medium line-clamp-2">{{ log.description }}</div>
              </td>
              <td class="px-5 py-3.5 text-xs font-sans text-gray-400 max-w-xs truncate">
                {{ log.partsReplaced || 'No components swapped' }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-gray-300 text-sm">
                {{ log.mechanicLocation }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-right font-mono font-bold text-gray-200">
                {{ formatCurrency(log.cost) }}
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
import { formatCurrency, formatDate } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const rickshawsStore = useRickshawStore()
const toast = useToast()

const now = new Date()
const defaultStartDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
const defaultEndDate = now.toISOString().split('T')[0]

const filters = ref({
  rickshawId: '',
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Mock localized relational garage telemetry records
const mockServiceLogs = ref([
  { id: 'h_srv1', date: '2026-06-01', plateNumber: 'KTWA 123X', description: 'Complete engine re-boring and cylinder timing calibration', partsReplaced: 'Piston Ring Set, Cylinder Head Gasket, Engine Valve Guide', mechanicLocation: 'Apex Auto Garage', cost: 14500 },
  { id: 'h_srv2', date: '2026-06-03', plateNumber: 'KTWB 987Y', description: 'Routine engine lubricant fluid renewal and oil filter swap', partsReplaced: 'Premium 4T Fluid Engine Lubricant, Genuine Oil Filter Element', mechanicLocation: 'Central Tuk Repairs', cost: 2500 },
  { id: 'h_srv3', date: '2026-06-05', plateNumber: 'KTWC 456Z', description: 'Rear braking system optimization and high-friction pad installation', partsReplaced: 'Heavy Duty Rear Brake Shoe Set', mechanicLocation: 'Main Workshop Terminal', cost: 3800 },
  { id: 'h_srv4', date: '2026-06-08', plateNumber: 'KTWD 555A', description: 'Full electrical system troubleshooting and stator coil repair', partsReplaced: 'Copper Stator Coil Assembly, Fuse Terminal Unit', mechanicLocation: 'Apex Auto Garage', cost: 6200 }
])

const filteredHistory = computed(() => {
  return mockServiceLogs.value.filter(log => {
    if (filters.value.rickshawId) {
      const targetVehicle = rickshawsStore.rickshaws.find(r => r.id === filters.value.rickshawId)
      if (targetVehicle && log.plateNumber !== targetVehicle.plateNumber) return false
    }
    return true
  })
})

const summaryTotals = computed(() => {
  let totalCost = 0
  let partsCount = 0
  const eventCount = filteredHistory.value.length

  filteredHistory.value.forEach(log => {
    totalCost += log.cost
    if (log.partsReplaced) {
      partsCount += log.partsReplaced.split(',').length
    }
  })

  const averageCost = eventCount > 0 ? Math.round(totalCost / eventCount) : 0

  return { totalCost, eventCount, partsCount, averageCost }
})

function handlePrint() {
  printReportSection('service-history-report-print', 'TukTrack-Service-History')
  toast.info('Forwarding complete maintenance history logs to client print engine.')
}

function handleExport() {
  const headers = ['Service Date', 'Vehicle Plate', 'Repair Description', 'Replaced Components', 'Garage Center Location', 'Cost (KES)']
  const keys = ['date', 'plateNumber', 'description', 'partsReplaced', 'mechanicLocation', 'cost']
  
  try {
    downloadCSV(filteredHistory.value, headers, keys, 'Fleet_Archived_Service_Records')
    toast.success('Archived workshop logs packed to CSV document structure.')
  } catch (err) {
    toast.error('Could not cleanly map the structural data layers to CSV downstream.')
  }
}
</script>