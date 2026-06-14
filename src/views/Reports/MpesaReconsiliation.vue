<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">M-Pesa Remittance Reconciliation</h2>
        <p class="text-sm text-gray-400">Match incoming Daraja API callback payloads directly against expected operator targets.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Audit Summary</span>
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
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Filter by Vehicle</label>
          <select 
            v-model="filters.rickshawId" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          >
            <option value="">All Fleet Units</option>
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
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Inflow Start Date</label>
          <input 
            type="date" 
            v-model="filters.startDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Inflow End Date</label>
          <input 
            type="date" 
            v-model="filters.endDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Receipt Search</label>
          <div class="relative">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
            <input 
              type="text" 
              v-model="filters.search" 
              placeholder="M-Pesa Code, Sender name..." 
              class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>
      </div>
    </Card>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard title="Total Reconciled Cash" :value="formatCurrency(metrics.reconciledSum)" :icon="CheckCircle" />
      <StatCard title="API Raw Volume Count" :value="metrics.totalCount" :icon="Cpu" />
      <StatCard 
        title="Unassigned Exceptions" 
        :value="metrics.unmatchedCount" 
        :icon="HelpCircle" 
        :class="metrics.unmatchedCount > 0 ? 'border-amber-500/20 text-amber-400' : ''"
      />
      <StatCard 
        title="Flagged Failed Callbacks" 
        :value="metrics.failedCount" 
        :icon="AlertOctagon" 
        :class="metrics.failedCount > 0 ? 'border-rose-500/20 text-rose-400' : ''"
      />
    </div>

    <Card id="mpesa-reconciliation-report-print">
      <template #header>
        <div class="flex items-center justify-between w-full">
          <div>
            <h3 class="text-base font-semibold text-white">Safaricom Daraja API Settlement Ledger</h3>
            <p class="text-xs text-gray-500 mt-0.5">Audit frame matches: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
          </div>
          <span class="text-xs font-semibold tracking-wide bg-gray-800 text-gray-300 px-3 py-1 border border-gray-700 rounded">
            STK Push / C2B Integrated Logs
          </span>
        </div>
      </template>

      <div class="overflow-x-auto -mx-5 -my-5">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Timestamp</th>
              <th class="px-5 py-3">M-Pesa Code</th>
              <th class="px-5 py-3">Sender / Operator</th>
              <th class="px-5 py-3">Linked Vehicle</th>
              <th class="px-5 py-3 text-right">Amount Sent</th>
              <th class="px-5 py-3 text-center">Reconciliation Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredTransactions.length === 0">
              <td colspan="6" class="text-center py-8 text-gray-500">
                No automated incoming payment matching records were found for the chosen filters.
              </td>
            </tr>
            <tr 
              v-for="tx in filteredTransactions" 
              :key="tx.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 text-gray-300 font-mono text-xs whitespace-nowrap">
                {{ tx.timestamp }}
              </td>
              <td class="px-5 py-3.5 text-teal-400 font-mono uppercase tracking-wider font-semibold">
                {{ tx.mpesaCode }}
              </td>
              <td class="px-5 py-3.5">
                <div class="flex flex-col">
                  <span class="font-medium text-gray-200">{{ tx.senderName }}</span>
                  <span class="text-xs text-gray-500 font-mono">{{ tx.senderPhone }}</span>
                </div>
              </td>
              <td class="px-5 py-3.5 text-gray-300 font-mono text-xs">
                {{ tx.plateNumber || '— Unassigned Exception' }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono font-semibold text-emerald-400">
                {{ formatCurrency(tx.amount) }}
              </td>
              <td class="px-5 py-3.5 text-center whitespace-nowrap">
                <span 
                  :class="[
                    'text-xs px-2.5 py-1 rounded-full font-medium inline-block',
                    tx.status === 'Matched' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                    tx.status === 'Unmatched' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                    'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  ]"
                >
                  {{ tx.status }}
                </span>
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

import { 
  Printer, Download, Search, CheckCircle, 
  Cpu, HelpCircle, AlertOctagon 
} from 'lucide-vue-next'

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

// Mock Daraja callback transactional records matching incoming production payloads
const mockMpesaTxns = ref([
  { id: 'tx1', timestamp: '2026-06-11 08:32:11', mpesaCode: 'RFA8934JND', senderName: 'Kelvin Thuku', senderPhone: '0712345678', plateNumber: 'KTWA 123X', amount: 1500, dateKey: '2026-06-11', status: 'Matched' },
  { id: 'tx2', timestamp: '2026-06-11 09:14:02', mpesaCode: 'RFA9102KDM', senderName: 'John Mwangi', senderPhone: '0722111222', plateNumber: 'KTWB 987Y', amount: 1500, dateKey: '2026-06-11', status: 'Matched' },
  { id: 'tx3', timestamp: '2026-06-10 17:45:50', mpesaCode: 'RF9842LMNS', senderName: 'Anonymous Driver', senderPhone: '0799000111', plateNumber: '', amount: 1200, dateKey: '2026-06-10', status: 'Unmatched' },
  { id: 'tx4', timestamp: '2026-06-09 06:00:22', mpesaCode: 'RF8123NMSK', senderName: 'Alice Wanjiku', senderPhone: '0733444555', plateNumber: 'KTWC 456Z', amount: 0, dateKey: '2026-06-09', status: 'Failed' }
])

// Pipeline Data Processing Engine Filter
const filteredTransactions = computed(() => {
  return mockMpesaTxns.value.filter(tx => {
    if (filters.value.rickshawId) {
      const activeRickshaw = rickshawsStore.rickshaws.find(r => r.id === filters.value.rickshawId)
      if (activeRickshaw && tx.plateNumber !== activeRickshaw.plateNumber) return false
    }

    if (filters.value.startDate && tx.dateKey < filters.value.startDate) return false
    if (filters.value.endDate && tx.dateKey > filters.value.endDate) return false

    if (filters.value.search) {
      const q = filters.value.search.toLowerCase()
      return tx.mpesaCode.toLowerCase().includes(q) || tx.senderName.toLowerCase().includes(q) || tx.senderPhone.includes(q)
    }

    return true
  })
})

// Compute Metrics Summary Block
const metrics = computed(() => {
  let reconciledSum = 0
  let unmatchedCount = 0
  let failedCount = 0

  filteredTransactions.value.forEach(tx => {
    if (tx.status === 'Matched') reconciledSum += tx.amount
    else if (tx.status === 'Unmatched') unmatchedCount++
    else if (tx.status === 'Failed') failedCount++
  })

  return {
    reconciledSum,
    totalCount: filteredTransactions.value.length,
    unmatchedCount,
    failedCount
  }
})

function handlePrint() {
  printReportSection('mpesa-reconciliation-report-print', 'TukTrack-Mpesa-Audit-Ledger')
  toast.info('Daraja API transaction document pushed to active printer.')
}

function handleExport() {
  const headers = ['Timestamp', 'M-Pesa Confirmation Reference Code', 'Sender Name', 'Phone', 'Mapped Asset Plate', 'Amount Received KSh', 'Status']
  const keys = ['timestamp', 'mpesaCode', 'senderName', 'senderPhone', 'plateNumber', 'amount', 'status']
  
  try {
    downloadCSV(filteredTransactions.value, headers, keys, `Mpesa_Reconciliation_Logs`)
    toast.success('M-Pesa tracking data dataset generated.')
  } catch (err) {
    toast.error('Reconciliation dataset export failed.')
  }
}
</script>