<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Vehicle Assignment History</h2>
        <p class="text-sm text-gray-400">Audit asset handovers, track driver shift rotations, and verify structural vehicle custody logs.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Audit Log</span>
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

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print grid grid-cols-1 sm:grid-cols-4 gap-4">
      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Search Driver or Plate</label>
        <input 
          type="text" 
          v-model="filters.searchQuery" 
          placeholder="Filter by operator name or vehicle plate..."
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Shift Vector</label>
        <select 
          v-model="filters.shiftType" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Rotations</option>
          <option value="Day Shift">Day Shift</option>
          <option value="Night Shift">Night Shift</option>
          <option value="Full Day">Full Day</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Assignment State</label>
        <select 
          v-model="filters.status" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All States</option>
          <option value="Active">Active (On Road)</option>
          <option value="Completed">Completed / Returned</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Evaluated Handovers</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryMetrics.totalCount }} Logs</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Deployments Now</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ summaryMetrics.activeCount }} Units</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Day Shift Allocations</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ summaryMetrics.dayCount }} Shifts</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Night Shift Allocations</p>
        <p class="text-2xl font-bold font-mono text-indigo-400 mt-1">{{ summaryMetrics.nightCount }} Shifts</p>
      </div>
    </div>

    <div id="assignment-history-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Relational Asset Deployment Registry</h3>
          <p class="text-xs text-gray-500 mt-0.5">Historical verification matrix tracking driver handover timelines.</p>
        </div>
        <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Custody Stream Synchronized
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Assignment Date</th>
              <th class="px-5 py-3 font-mono">Vehicle Plate</th>
              <th class="px-5 py-3">Assigned Operator</th>
              <th class="px-5 py-3">Shift Rotation Type</th>
              <th class="px-5 py-3 text-right font-mono">Odometer Start</th>
              <th class="px-5 py-3 text-right font-mono">Odometer Return</th>
              <th class="px-5 py-3 text-center">Current Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredAssignments.length === 0">
              <td colspan="7" class="text-center py-8 text-gray-500">
                No archived asset custody or driver assignment logs matched your query configurations.
              </td>
            </tr>
            <tr 
              v-for="log in filteredAssignments" 
              :key="log.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ log.date }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-teal-400 font-semibold tracking-wider">
                {{ log.plateNumber }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-white font-medium">
                {{ log.driverName }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <span 
                  :class="[
                    'text-xs px-2 py-0.5 rounded-full font-medium',
                    log.shiftType === 'Day Shift' ? 'bg-amber-500/10 text-amber-400' :
                    log.shiftType === 'Night Shift' ? 'bg-indigo-500/10 text-indigo-400' :
                    'bg-purple-500/10 text-purple-400'
                  ]"
                >
                  {{ log.shiftType }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-400 text-xs">
                {{ log.odoStart.toLocaleString() }} km
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-400 text-xs">
                {{ log.odoEnd ? log.odoEnd.toLocaleString() + ' km' : 'On Road' }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-center text-xs font-semibold">
                <span :class="log.status === 'Active' ? 'text-teal-400' : 'text-gray-500'">
                  {{ log.status }}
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
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const toast = useToast()

const filters = ref({
  searchQuery: '',
  shiftType: '',
  status: ''
})

// Mock historical assignment dataset mimicking core PostgreSQL ledger records
const mockAssignments = ref([
  { id: 'asgn1', date: '2026-06-11', plateNumber: 'KTWA 123X', driverName: 'John Mwangi', shiftType: 'Day Shift', odoStart: 12450, odoEnd: null, status: 'Active' },
  { id: 'asgn2', date: '2026-06-11', plateNumber: 'KTWB 987Y', driverName: 'Peter Kamau', shiftType: 'Day Shift', odoStart: 45890, odoEnd: null, status: 'Active' },
  { id: 'asgn3', date: '2026-06-10', plateNumber: 'KTWC 456Z', driverName: 'Alice Wanjiku', shiftType: 'Night Shift', odoStart: 21340, odoEnd: 21465, status: 'Completed' },
  { id: 'asgn4', date: '2026-06-10', plateNumber: 'KTWD 555A', driverName: 'Kelvin Thuku', shiftType: 'Full Day', odoStart: 9820, odoEnd: 9985, status: 'Completed' },
  { id: 'asgn5', date: '2026-06-09', plateNumber: 'KTWA 123X', driverName: 'John Mwangi', shiftType: 'Day Shift', odoStart: 12310, odoEnd: 12450, status: 'Completed' }
])

const filteredAssignments = computed(() => {
  return mockAssignments.value.filter(log => {
    // Text search query filter logic
    if (filters.value.searchQuery) {
      const normalQuery = filters.value.searchQuery.toLowerCase()
      const matchesDriver = log.driverName.toLowerCase().includes(normalQuery)
      const matchesPlate = log.plateNumber.toLowerCase().includes(normalQuery)
      if (!matchesDriver && !matchesPlate) return false
    }

    // Dropdown filters
    if (filters.value.shiftType && log.shiftType !== filters.value.shiftType) return false
    if (filters.value.status && log.status !== filters.value.status) return false

    return true
  })
})

const summaryMetrics = computed(() => {
  let activeCount = 0
  let dayCount = 0
  let nightCount = 0
  const totalCount = filteredAssignments.value.length

  filteredAssignments.value.forEach(log => {
    if (log.status === 'Active') activeCount++
    if (log.shiftType === 'Day Shift') dayCount++
    else if (log.shiftType === 'Night Shift') nightCount++
  })

  return { totalCount, activeCount, dayCount, nightCount }
})

function handlePrint() {
  printReportSection('assignment-history-report-print', 'TukTrack-Assignment-History')
  toast.info('Forwarding asset handover audit history sheets to standard system printing layer.')
}

function handleExport() {
  const headers = ['Assignment Date', 'Vehicle Plate', 'Driver Operator Name', 'Shift Rotation Type', 'Odometer Departure Metric', 'Odometer Return Metric', 'Current Custody State']
  const keys = ['date', 'plateNumber', 'driverName', 'shiftType', 'odoStart', 'odoEnd', 'status']
  
  try {
    downloadCSV(filteredAssignments.value, headers, keys, 'Fleet_Vehicle_Assignment_Audit_Logs')
    toast.success('Handovers analytical matrix packed cleanly to disk storage space.')
  } catch (err) {
    toast.error('Could not correctly map database records structure to CSV serialization layout.')
  }
}
</script>