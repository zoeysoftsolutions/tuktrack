<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Waiver Impact Assessment</h2>
        <p class="text-sm text-gray-400">Monitor authorized lease relief metrics and analyze revenue forgiveness across the operator network.</p>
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
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Primary Waiver Reason</label>
        <select 
          v-model="filters.reason" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Relief Reasons</option>
          <option value="Mechanical Breakdown">Mechanical Breakdown</option>
          <option value="Medical Emergency">Medical Emergency</option>
          <option value="County Council Clampdown">County Council Clampdown</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Tracking From</label>
        <input 
          type="date" 
          v-model="filters.startDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Tracking To</label>
        <input 
          type="date" 
          v-model="filters.endDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Revenue Forgiven</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ formatCurrency(summaryMetrics.totalWaived) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Approved Relief Events</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryMetrics.eventCount }} Cases</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mean Waiver Quantum</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ formatCurrency(summaryMetrics.averageWaiver) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Baseline Gross Friction Ratio</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ summaryMetrics.frictionRatio }}%</p>
      </div>
    </div>

    <div id="waiver-impact-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Authorized Operational Fee Waivers</h3>
          <p class="text-xs text-gray-500 mt-0.5">Calculated ledger audit window: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono text-amber-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Audit Pipeline Reconciled
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Authorization Date</th>
              <th class="px-5 py-3">Operator Name</th>
              <th class="px-5 py-3 font-mono">Asset Plate</th>
              <th class="px-5 py-3">Adjustment Ground Reason</th>
              <th class="px-5 py-3">Authorized By</th>
              <th class="px-5 py-3 text-right">Forgiven Value</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredWaivers.length === 0">
              <td colspan="6" class="text-center py-8 text-gray-500">
                No verified lease relief concessions or waiver allocations located for this sequence.
              </td>
            </tr>
            <tr 
              v-for="waiver in filteredWaivers" 
              :key="waiver.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ waiver.date }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-gray-200 font-medium">
                {{ waiver.operatorName }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-teal-400 tracking-wider">
                {{ waiver.plateNumber }}
              </td>
              <td class="px-5 py-3.5 max-w-xs truncate text-gray-300">
                {{ waiver.reason }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-gray-400 text-xs font-sans">
                {{ waiver.authorizedBy }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-right font-mono font-bold text-rose-400">
                {{ formatCurrency(waiver.amount) }}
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
  reason: '',
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Mock historical concessions tracking state from PostgreSQL core databases
const mockWaiverData = ref([
  { id: 'wav1', date: '2026-06-03', operatorName: 'Peter Kamau', plateNumber: 'KTWA 123X', reason: 'Mechanical Breakdown - Clutch assembly replacement delay', authorizedBy: 'Admin Main', amount: 1200 },
  { id: 'wav2', date: '2026-06-05', operatorName: 'John Mwangi', plateNumber: 'KTWB 987Y', reason: 'County Council Clampdown - Erroneous zonal operational ticket arrest', authorizedBy: 'System Manager', amount: 1500 },
  { id: 'wav3', date: '2026-06-08', operatorName: 'Alice Wanjiku', plateNumber: 'KTWC 456Z', reason: 'Medical Emergency - Outpatient hospital check validation documentation', authorizedBy: 'Admin Main', amount: 1200 },
  { id: 'wav4', date: '2026-06-10', operatorName: 'Kelvin Thuku', plateNumber: 'KTWD 555A', reason: 'Mechanical Breakdown - Rear brake cylinder leak garage hold', authorizedBy: 'System Manager', amount: 600 }
])

const filteredWaivers = computed(() => {
  return mockWaiverData.value.filter(item => {
    if (filters.value.reason && item.reason.indexOf(filters.value.reason) === -1) return false
    return true
  })
})

const summaryMetrics = computed(() => {
  let totalWaived = 0
  const eventCount = filteredWaivers.value.length

  filteredWaivers.value.forEach(item => {
    totalWaived += item.amount
  })

  const averageWaiver = eventCount > 0 ? Math.round(totalWaived / eventCount) : 0
  
  // Hypothetical global fleet collections context baseline ratio comparison
  const mockBaselineExpectedGross = 180000
  const frictionRatio = mockBaselineExpectedGross > 0 ? ((totalWaived / mockBaselineExpectedGross) * 100).toFixed(1) : 0

  return { totalWaived, eventCount, averageWaiver, frictionRatio }
})

function handlePrint() {
  printReportSection('waiver-impact-report-print', 'TukTrack-Waiver-Impact')
  toast.info('Piping waiver metrics output structure to printing queue system.')
}

function handleExport() {
  const headers = ['Date', 'Operator', 'Vehicle Plate', 'Ground Concession Reason', 'Authorized Official Signature', 'Waived Gross Value']
  const keys = ['date', 'operatorName', 'plateNumber', 'reason', 'authorizedBy', 'amount']
  
  try {
    downloadCSV(filteredWaivers.value, headers, keys, 'Fleet_Lease_Waiver_Impact_Report')
    toast.success('Waiver mitigation balances exported out safely.')
  } catch (err) {
    toast.error('Could not cleanly initialize the CSV data formatting pipeline.')
  }
}
</script>