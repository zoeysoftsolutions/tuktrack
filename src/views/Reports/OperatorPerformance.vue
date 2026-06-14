<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Operator Performance Scorecard</h2>
        <p class="text-sm text-gray-400">Evaluate driver remittance consistency, efficiency scores, and behavioral safety telemetry.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Scorecards</span>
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

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print flex flex-col sm:flex-row gap-4">
      <div class="flex-1">
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Search Operator Name</label>
        <input 
          type="text" 
          v-model="filters.searchQuery" 
          placeholder="Filter by operator name..."
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Efficiency Bracket</label>
        <select 
          v-model="filters.efficiencyTier" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500 sm:w-48"
        >
          <option value="">All Efficiency Tiers</option>
          <option value="high">Optimal (90%+)</option>
          <option value="mid">Stable (75% - 89%)</option>
          <option value="low">At Risk (<75%)</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Top Fleet Earner</p>
        <p class="text-lg font-bold text-white mt-1 truncate">John Mwangi</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Network Collection Mean</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">90.2%</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Evaluated Drivers</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">4 Operators</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Behavioral Risk Alerts</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">1 Case</p>
      </div>
    </div>

    <div id="operator-performance-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Driver Remittance & Behavioral Audit Sheet</h3>
          <p class="text-xs text-gray-500 mt-0.5">Real-time analytical rankings derived from relational lease logs.</p>
        </div>
        <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Operator Ranking Live
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Operator Name</th>
              <th class="px-5 py-3 text-right">Target Baseline</th>
              <th class="px-5 py-3 text-right">Actual Remitted</th>
              <th class="px-5 py-3 text-right">Total Waivers</th>
              <th class="px-5 py-3 text-center">Incidents</th>
              <th class="px-5 py-3 text-right">Efficiency Rate</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredPerformanceData.length === 0">
              <td colspan="6" class="text-center py-8 text-gray-500">
                No active operator logs match your query parameters.
              </td>
            </tr>
            <tr 
              v-for="driver in filteredPerformanceData" 
              :key="driver.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap text-white font-medium">
                {{ driver.name }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-400">
                {{ formatCurrency(driver.target) }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-emerald-400">
                {{ formatCurrency(driver.remitted) }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-rose-400">
                {{ formatCurrency(driver.waivers) }}
              </td>
              <td class="px-5 py-3.5 text-center whitespace-nowrap">
                <span 
                  v-if="driver.incidents > 0" 
                  class="px-2 py-0.5 rounded text-xs bg-rose-500/10 text-rose-400 font-mono font-semibold"
                >
                  {{ driver.incidents }} Alerted
                </span>
                <span v-else class="text-gray-500 font-sans text-xs">—</span>
              </td>
              <td class="px-5 py-3.5 text-right font-mono font-bold">
                <span :class="driver.efficiency >= 90 ? 'text-emerald-400' : driver.efficiency >= 75 ? 'text-amber-400' : 'text-rose-400'">
                  {{ driver.efficiency }}%
                </span>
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
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const toast = useToast()

const filters = ref({
  searchQuery: '',
  efficiencyTier: ''
})

// Mock cross-referenced operator dataset
const mockOperatorPerformance = ref([
  { id: 'op1', name: 'John Mwangi', target: 36000, remitted: 35800, waivers: 0, incidents: 0, efficiency: 99 },
  { id: 'op2', name: 'Peter Kamau', target: 36000, remitted: 34500, waivers: 1200, incidents: 1, efficiency: 95 },
  { id: 'op3', name: 'Kelvin Thuku', target: 36000, remitted: 31200, waivers: 600, incidents: 0, efficiency: 86 },
  { id: 'op4', name: 'Alice Wanjiku', target: 36000, remitted: 29000, waivers: 1200, incidents: 1, efficiency: 80 }
])

// Filtering processing engine
const filteredPerformanceData = computed(() => {
  return mockOperatorPerformance.value.filter(driver => {
    // Search filter constraint
    if (filters.value.searchQuery) {
      const normalName = driver.name.toLowerCase()
      const normalQuery = filters.value.searchQuery.toLowerCase()
      if (!normalName.includes(normalQuery)) return false
    }

    // Bracket drop-down logic
    if (filters.value.efficiencyTier) {
      if (filters.value.efficiencyTier === 'high' && driver.efficiency < 90) return false
      if (filters.value.efficiencyTier === 'mid' && (driver.efficiency < 75 || driver.efficiency >= 90)) return false
      if (filters.value.efficiencyTier === 'low' && driver.efficiency >= 75) return false
    }

    return true
  })
})

function handlePrint() {
  printReportSection('operator-performance-report-print', 'TukTrack-Operator-Performance')
  toast.info('Sending driver scorecards summary matrix to standard print layout.')
}

function handleExport() {
  const headers = ['Operator Identity Name', 'Target Obligation Value', 'Total Net Remitted', 'Authorized Relief Waivers', 'Linked Road Incidents', 'Collection Efficiency Factor']
  const keys = ['name', 'target', 'remitted', 'waivers', 'incidents', 'efficiency']
  
  try {
    downloadCSV(filteredPerformanceData.value, headers, keys, 'Fleet_Driver_Performance_Scorecards')
    toast.success('Performance rankings data layer packed to CSV layout.')
  } catch (err) {
    toast.error('Failed to translate data architecture to spreadsheet output stream.')
  }
}
</script>