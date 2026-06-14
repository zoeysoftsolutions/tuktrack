<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Incident & Compliance Analysis</h2>
        <p class="text-sm text-gray-400">Review vehicle downtime events, asset damage logs, and regulatory enforcement liabilities.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Summary</span>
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
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Severity Classification</label>
        <select 
          v-model="filters.severity" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Severity Thresholds</option>
          <option value="Low">Low (Minor Delay)</option>
          <option value="Medium">Medium (Fines/Impound)</option>
          <option value="High">High (Major Damage)</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Incident Logged From</label>
        <input 
          type="date" 
          v-model="filters.startDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Incident Logged To</label>
        <input 
          type="date" 
          v-model="filters.endDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Tracked Incidents</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryMetrics.totalCount }} Events</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Unresolved Cases</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ summaryMetrics.activeCount }} Open</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Cumulative Legal & Fine Outlay</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ formatCurrency(summaryMetrics.totalLiability) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Incident Resolution Velocity</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ summaryMetrics.resolutionRate }}%</p>
      </div>
    </div>

    <div id="incident-analysis-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Itemized Security & Regulatory Incident Log</h3>
          <p class="text-xs text-gray-500 mt-0.5">Audit compilation window: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono text-rose-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Compliance Pipeline Active
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Occurrence Date</th>
              <th class="px-5 py-3 font-mono">Vehicle Asset</th>
              <th class="px-5 py-3">Operator Name</th>
              <th class="px-5 py-3">Incident Nature & Details</th>
              <th class="px-5 py-3 text-center">Severity</th>
              <th class="px-5 py-3 text-center">Case State</th>
              <th class="px-5 py-3 text-right">Fines / Costs</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredIncidents.length === 0">
              <td colspan="7" class="text-center py-8 text-gray-500">
                No active compliance exceptions or safety violations registered under current rules.
              </td>
            </tr>
            <tr 
              v-for="incident in filteredIncidents" 
              :key="incident.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ incident.date }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-teal-400 font-semibold tracking-wider">
                {{ incident.plateNumber }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-gray-200 font-medium">
                {{ incident.operatorName }}
              </td>
              <td class="px-5 py-3.5 max-w-xs text-gray-300">
                <div class="font-normal text-xs leading-relaxed truncate" :title="incident.details">
                  {{ incident.details }}
                </div>
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-center">
                <span 
                  :class="[
                    'text-xs px-2 py-0.5 rounded border font-semibold',
                    incident.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                    incident.severity === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-teal-500/10 text-teal-400 border-teal-500/20'
                  ]"
                >
                  {{ incident.severity }}
                </span>
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-center text-xs">
                <span :class="incident.status === 'Resolved' ? 'text-emerald-400' : 'text-amber-400'">
                  {{ incident.status }}
                </span>
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-right font-mono font-bold text-gray-200">
                {{ formatCurrency(incident.cost) }}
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
import { formatCurrency, formatDate } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const toast = useToast()

const now = new Date()
const defaultStartDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
const defaultEndDate = now.toISOString().split('T')[0]

const filters = ref({
  severity: '',
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Mock compliance database historical data mapping
const mockIncidentsData = ref([
  { id: 'inc1', date: '2026-06-02', plateNumber: 'KTWA 123X', operatorName: 'Peter Kamau', details: 'County Council clamping for picking passengers outside authorized parking lines', severity: 'Medium', status: 'Resolved', cost: 3500 },
  { id: 'inc2', date: '2026-06-04', plateNumber: 'KTWB 987Y', operatorName: 'John Mwangi', details: 'Minor structural collision with motorcycle—damaged passenger left side mirror rail guard', severity: 'Low', status: 'Resolved', cost: 1200 },
  { id: 'inc3', date: '2026-06-07', plateNumber: 'KTWC 456Z', operatorName: 'Alice Wanjiku', details: 'Major transmission bracket fracture after driving over un-marked road excavation pit', severity: 'High', status: 'Open', cost: 18500 },
  { id: 'inc4', date: '2026-06-09', plateNumber: 'KTWD 555A', operatorName: 'Kelvin Thuku', details: 'Traffic police vehicle inspection hold over minor cracked brake light shell housing casing', severity: 'Medium', status: 'Open', cost: 200 }
])

const filteredIncidents = computed(() => {
  return mockIncidentsData.value.filter(item => {
    if (filters.value.severity && item.severity !== filters.value.severity) return false
    return true
  })
})

const summaryMetrics = computed(() => {
  let totalLiability = 0
  let activeCount = 0
  let resolvedCount = 0
  const totalCount = filteredIncidents.value.length

  filteredIncidents.value.forEach(item => {
    totalLiability += item.cost
    if (item.status === 'Open') activeCount++
    else if (item.status === 'Resolved') resolvedCount++
  })

  const resolutionRate = totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 100

  return { totalCount, activeCount, totalLiability, resolutionRate }
})

function handlePrint() {
  printReportSection('incident-analysis-report-print', 'TukTrack-Incident-Analysis')
  toast.info('Exporting compliance review matrix to layout parser.')
}

function handleExport() {
  const headers = ['Date', 'Vehicle Plate', 'Operator Name', 'Detailed Description', 'Severity Tier', 'Resolution Status', 'Associated Cost']
  const keys = ['date', 'plateNumber', 'operatorName', 'details', 'severity', 'status', 'cost']
  
  try {
    downloadCSV(filteredIncidents.value, headers, keys, 'Fleet_Incident_Compliance_Extract')
    toast.success('Security logs packed successfully to comma-separated layout.')
  } catch (err) {
    toast.error('Could not run data pipeline sheet packaging.')
  }
}
</script>