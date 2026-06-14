<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Asset Utilization Report</h2>
        <p class="text-sm text-gray-400">Track deployments, analyze active duty cycles, and identify under-utilized fleet machinery.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Report</span>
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

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Analysis Window From</label>
        <input 
          type="date" 
          v-model="filters.startDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Analysis Window To</label>
        <input 
          type="date" 
          v-model="filters.endDate" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Mean Fleet Utilization</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ summaryMetrics.avgUtilization }}%</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Active Shifts Logged</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryMetrics.totalShifts }} Shifts</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Aggregate Running Hours</p>
        <p class="text-2xl font-bold font-mono text-emerald-400 mt-1">{{ summaryMetrics.totalHours }} Hrs</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Severe Downtime Incidents</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ summaryMetrics.downtimeCount }} Days</p>
      </div>
    </div>

    <div id="asset-utilization-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Vehicle Runtime & Capacity Efficiency Matrix</h3>
          <p class="text-xs text-gray-500 mt-0.5">Evaluated window line timeline: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Active Fleet Sizing Metrics Optimized
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Vehicle Identifier Plate</th>
              <th class="px-5 py-3 text-center">Active Duty Days</th>
              <th class="px-5 py-3 text-center">Workshop Downtime</th>
              <th class="px-5 py-3 text-right">Logged Operating Hours</th>
              <th class="px-5 py-3 text-right">Utilization Threshold Rate</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="utilizationData.length === 0">
              <td colspan="5" class="text-center py-8 text-gray-500">
                No deployment or assignment metrics data streaming logs found.
              </td>
            </tr>
            <tr 
              v-for="row in utilizationData" 
              :key="row.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 font-mono text-teal-400 tracking-wider font-semibold">
                {{ row.plateNumber }}
              </td>
              <td class="px-5 py-3.5 text-center font-mono text-gray-200">
                {{ row.activeDays }} Days
              </td>
              <td class="px-5 py-3.5 text-center font-mono text-rose-400">
                {{ row.downtimeDays }} Days
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-300">
                {{ row.hoursLogged }} Hrs
              </td>
              <td class="px-5 py-3.5 text-right font-mono font-bold">
                <span :class="row.rate >= 85 ? 'text-emerald-400' : row.rate >= 70 ? 'text-amber-400' : 'text-rose-400'">
                  {{ row.rate }}%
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
import { formatDate } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const toast = useToast()

const now = new Date()
const defaultStartDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
const defaultEndDate = now.toISOString().split('T')[0]

const filters = ref({
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Mock analytical structural dataset matching active state models
const utilizationData = ref([
  { id: 'utl1', plateNumber: 'KTWA 123X', activeDays: 26, downtimeDays: 2, hoursLogged: 208, rate: 92 },
  { id: 'utl2', plateNumber: 'KTWB 987Y', activeDays: 28, downtimeDays: 0, hoursLogged: 224, rate: 100 },
  { id: 'utl3', plateNumber: 'KTWC 456Z', activeDays: 20, downtimeDays: 7, hoursLogged: 160, rate: 71 },
  { id: 'utl4', plateNumber: 'KTWD 555A', activeDays: 24, downtimeDays: 3, hoursLogged: 192, rate: 85 }
])

// Metrics calculation reduction block
const summaryMetrics = computed(() => {
  let totalShifts = 0
  let totalHours = 0
  let downtimeCount = 0
  let cumulativeRate = 0
  const totalAssets = utilizationData.value.length

  utilizationData.value.forEach(row => {
    totalShifts += row.activeDays
    totalHours += row.hoursLogged
    downtimeCount += row.downtimeDays
    cumulativeRate += row.rate
  })

  const avgUtilization = totalAssets > 0 ? Math.round(cumulativeRate / totalAssets) : 0

  return { avgUtilization, totalShifts, totalHours, downtimeCount }
})

function handlePrint() {
  printReportSection('asset-utilization-report-print', 'TukTrack-Asset-Utilization')
  toast.info('Sending deployment capacity sheet metrics layout to printer pipeline.')
}

function handleExport() {
  const headers = ['Vehicle Plate Plate', 'Active Duty Days Count', 'Workshop System Downtime Days', 'Logged Operating Hours Sum', 'Utilization Rate Factor']
  const keys = ['plateNumber', 'activeDays', 'downtimeDays', 'hoursLogged', 'rate']
  
  try {
    downloadCSV(utilizationData.value, headers, keys, 'Fleet_Asset_Utilization_Metrics')
    toast.success('Capacity tracking metrics compiled to disk document successfully.')
  } catch (err) {
    toast.error('Could not cleanly initialize the CSV mapping matrix data stream.')
  }
}
</script>