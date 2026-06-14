<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Deficit & Backlog Aging Report</h2>
        <p class="text-sm text-gray-400">Monitor uncollected revenue arrears, track debt aging, and isolate outstanding balances by vehicle.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Arrears Sheet</span>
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

    <Card class="no-print">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Filter by Rickshaw</label>
          <select 
            v-model="filters.rickshawId" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          >
            <option value="">All Fleet Arrears</option>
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
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Deficit Origin From</label>
          <input 
            type="date" 
            v-model="filters.startDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Deficit Origin To</label>
          <input 
            type="date" 
            v-model="filters.endDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Search Arrears Registry</label>
          <div class="relative">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <input 
              type="text" 
              v-model="filters.search" 
              placeholder="Operator name, plate..." 
              class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>
      </div>
    </Card>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Total Cumulative Deficit" :value="formatCurrency(metrics.totalDeficit)" :icon="ShieldAlert" class="border-rose-500/20 text-rose-400" />
      <StatCard title="Accounts In Arrears" :value="metrics.accountsCount" :icon="Users" />
      <StatCard title="Average Arrears Duration" :value="`${metrics.avgAgeDays} Days`" :icon="Clock" />
      <StatCard title="Critical Risk Level Accounts" :value="metrics.criticalCount" :icon="AlertTriangle" :class="metrics.criticalCount > 0 ? 'border-amber-500/20 text-amber-400' : ''" />
    </div>

    <Card id="deficit-backlog-report-print">
      <template #header>
        <div class="flex items-center justify-between w-full">
          <div>
            <h3 class="text-base font-semibold text-white">Outstanding Arrears Aging Ledger</h3>
            <p class="text-xs text-gray-500 mt-0.5">Timeline parameters: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
          </div>
          <span class="text-xs font-semibold bg-rose-500/10 text-rose-400 px-3 py-1 border border-rose-500/20 rounded-full">
            Collections Enforcement Pipeline Active
          </span>
        </div>
      </template>

      <div class="overflow-x-auto -mx-5 -my-5">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Operator Name</th>
              <th class="px-5 py-3">Vehicle Plate</th>
              <th class="px-5 py-3 text-center">Unpaid Days Count</th>
              <th class="px-5 py-3 text-right">Oldest Deficit Date</th>
              <th class="px-5 py-3 text-right">Total Outstanding Arrears</th>
              <th class="px-5 py-3 text-center">Risk Classification</th>
              <th class="px-5 py-3 text-right no-print">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredArrears.length === 0">
              <td colspan="7" class="text-center py-8 text-gray-500">
                No outstanding backlogs match your selected filter parameters.
              </td>
            </tr>
            <tr 
              v-for="row in filteredArrears" 
              :key="row.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap">
                <div class="flex flex-col">
                  <span class="font-medium text-gray-200">{{ row.operatorName }}</span>
                  <span class="text-xs text-gray-500 font-mono">{{ row.phone }}</span>
                </div>
              </td>
              <td class="px-5 py-3.5 text-teal-400 font-mono text-xs tracking-wider">
                {{ row.plateNumber }}
              </td>
              <td class="px-5 py-3.5 text-center font-mono text-gray-300">
                {{ row.unpaidDays }} shifts
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-400">
                {{ formatDate(row.oldestDate) }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-rose-400 font-semibold">
                {{ formatCurrency(row.totalArrears) }}
              </td>
              <td class="px-5 py-3.5 text-center whitespace-nowrap">
                <span 
                  :class="[
                    'text-xs px-2.5 py-1 rounded-full font-medium inline-block',
                    row.totalArrears >= 5000 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  ]"
                >
                  {{ row.totalArrears >= 5000 ? 'Critical Default' : 'Standard Arrears' }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-right whitespace-nowrap no-print">
                <button 
                  @click="issueDemandNotice(row)"
                  class="text-xs px-2.5 py-1.5 bg-rose-950/40 border border-rose-900/50 text-rose-300 rounded hover:bg-rose-900 hover:text-white transition-colors"
                >
                  Issue Notice
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRickshawStore } from '@/stores/rickshaws'
import { useToast } from '@/composables/useToast'
import { formatCurrency, formatDate } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'

import Card from '@/components/ui/Card.vue'
import StatCard from '@/components/ui/StatCard.vue'

import { Printer, Download, Search, ShieldAlert, Users, Clock, AlertTriangle } from 'lucide-vue-next'

const rickshawsStore = useRickshawStore()
const toast = useToast()

const now = new Date()
const defaultStartDate = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0]
const defaultEndDate = now.toISOString().split('T')[0]

const filters = ref({
  rickshawId: '',
  startDate: defaultStartDate,
  endDate: defaultEndDate,
  search: ''
})

// Simulated aging backlog dataset
const mockArrearsData = ref([
  { id: 'arr1', operatorName: 'Alice Wanjiku', phone: '0733444555', plateNumber: 'KTWC 456Z', unpaidDays: 3, oldestDate: '2026-06-02', totalArrears: 3600, ageDays: 9 },
  { id: 'arr2', operatorName: 'Peter Kamau', phone: '0701999888', plateNumber: 'KTWD 555A', unpaidDays: 5, oldestDate: '2026-06-01', totalArrears: 7500, ageDays: 10 },
  { id: 'arr3', operatorName: 'John Mwangi', phone: '0722111222', plateNumber: 'KTWB 987Y', unpaidDays: 1, oldestDate: '2026-06-02', totalArrears: 300, ageDays: 9 }
])

// Filter pipeline logic
const filteredArrears = computed(() => {
  return mockArrearsData.value.filter(row => {
    if (filters.value.rickshawId) {
      const activeRickshaw = rickshawsStore.rickshaws.find(r => r.id === filters.value.rickshawId)
      if (activeRickshaw && row.plateNumber !== activeRickshaw.plateNumber) return false
    }

    if (filters.value.startDate && row.oldestDate < filters.value.startDate) return false
    if (filters.value.endDate && row.oldestDate > filters.value.endDate) return false

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase()
      return row.operatorName.toLowerCase().includes(q) || row.plateNumber.toLowerCase().includes(q)
    }

    return true
  })
})

// Aggregate calculation engine
const metrics = computed(() => {
  let totalDeficit = 0
  let criticalCount = 0
  let ageSum = 0

  filteredArrears.value.forEach(row => {
    totalDeficit += row.totalArrears
    ageSum += row.ageDays
    if (row.totalArrears >= 5000) criticalCount++
  })

  const avgAgeDays = filteredArrears.value.length > 0 ? Math.round(ageSum / filteredArrears.value.length) : 0

  return {
    totalDeficit,
    accountsCount: filteredArrears.value.length,
    avgAgeDays,
    criticalCount
  }
})

function issueDemandNotice(row) {
  toast.success(`Arrears collection reminder generated for ${row.operatorName}. SMS dispatch scheduled.`)
}

function handlePrint() {
  printReportSection('deficit-backlog-report-print', 'TukTrack-Arrears-Aging')
  toast.info('Arrears document forwarded to system print buffer.')
}

function handleExport() {
  const headers = ['Operator Name', 'Phone', 'Vehicle Plate', 'Unpaid Shifts Count', 'Oldest Arrears Date', 'Total Debt Outstanding']
  const keys = ['operatorName', 'phone', 'plateNumber', 'unpaidDays', 'oldestDate', 'totalArrears']
  
  try {
    downloadCSV(filteredArrears.value, headers, keys, `Fleet_Deficit_Arrears_Aging`)
    toast.success('Debt metrics dataset packaged to spreadsheet output.')
  } catch (err) {
    toast.error('Could not run data array exporter pipelines.')
  }
}
</script>