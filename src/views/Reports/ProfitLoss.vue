<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Net Profit & Loss Statement</h2>
        <p class="text-sm text-gray-400">Review corporate bottom lines, analyze margins, and track operational overhead balances.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Statement</span>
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

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Accounting Period From</label>
          <input 
            type="date" 
            v-model="filters.startDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Accounting Period To</label>
          <input 
            type="date" 
            v-model="filters.endDate" 
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-5 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross Revenue Recognized</p>
        <p class="text-2xl font-bold font-mono text-emerald-400 mt-1">{{ formatCurrency(plMetrics.grossRevenue) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-5 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Operational Expenses</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ formatCurrency(plMetrics.totalExpenses) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-5 rounded-xl" :class="plMetrics.netProfit >= 0 ? 'border-teal-500/20' : 'border-rose-500/20'">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Net Operating Income</p>
        <div class="flex items-baseline gap-2 mt-1">
          <p class="text-2xl font-bold font-mono text-white">{{ formatCurrency(plMetrics.netProfit) }}</p>
          <span class="text-xs font-semibold font-mono" :class="plMetrics.netProfit >= 0 ? 'text-teal-400' : 'text-rose-400'">
            ({{ plMetrics.margin }}%)
          </span>
        </div>
      </div>
    </div>

    <div id="profit-loss-statement-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div class="px-6 py-5 border-b border-gray-800 bg-gray-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <h3 class="text-base font-semibold text-white">Statement of Financial Performance</h3>
          <p class="text-xs text-gray-500 mt-0.5">Reporting Window: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono font-medium text-gray-400 bg-gray-950 border border-gray-800 px-3 py-1 rounded">
          Corporate Ledger Baseline Currency: KES
        </span>
      </div>

      <div class="p-6 space-y-8">
        <div>
          <h4 class="text-xs font-bold text-teal-400 uppercase tracking-widest border-b border-gray-800 pb-2 mb-3">1. Revenue Accounts</h4>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between items-center text-gray-300">
              <span>Operator Target Fleet Remittances</span>
              <span class="font-mono">{{ formatCurrency(ledgerDetails.remittances) }}</span>
            </div>
            <div class="flex justify-between items-center text-gray-300">
              <span>Ad-hoc / Miscellaneous Single Shift Income</span>
              <span class="font-mono">{{ formatCurrency(ledgerDetails.miscIncome) }}</span>
            </div>
            <div class="flex justify-between items-center font-semibold text-white pt-2 border-t border-gray-800/60">
              <span>Total Operating Revenue (A)</span>
              <span class="font-mono text-emerald-400">{{ formatCurrency(plMetrics.grossRevenue) }}</span>
            </div>
          </div>
        </div>

        <div>
          <h4 class="text-xs font-bold text-rose-400 uppercase tracking-widest border-b border-gray-800 pb-2 mb-3">2. Direct Operating Overhead</h4>
          <div class="space-y-3 text-sm">
            <div class="flex justify-between items-center text-gray-300">
              <span>Mechanical Workshop & Garage Repairs</span>
              <span class="font-mono">({{ formatCurrency(ledgerDetails.maintenance) }})</span>
            </div>
            <div class="flex justify-between items-center text-gray-300">
              <span>Spare Parts & Fleet Component Inventory Purchases</span>
              <span class="font-mono">({{ formatCurrency(ledgerDetails.spareParts) }})</span>
            </div>
            <div class="flex justify-between items-center text-gray-300">
              <span>Insurance Underwriting & Licensing Accruals</span>
              <span class="font-mono">({{ formatCurrency(ledgerDetails.insuranceFees) }})</span>
            </div>
            <div class="flex justify-between items-center font-semibold text-white pt-2 border-t border-gray-800/60">
              <span>Total Operating Deductions (B)</span>
              <span class="font-mono text-rose-400">({{ formatCurrency(plMetrics.totalExpenses) }})</span>
            </div>
          </div>
        </div>

        <div class="bg-gray-950 border border-gray-800 p-4 rounded-lg flex justify-between items-center">
          <div class="text-sm font-bold text-white uppercase tracking-wider">
            Net Reconciled Cash Flow Balance (A - B)
          </div>
          <div class="text-xl font-bold font-mono" :class="plMetrics.netProfit >= 0 ? 'text-teal-400' : 'text-rose-400'">
            {{ formatCurrency(plMetrics.netProfit) }}
          </div>
        </div>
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
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Static accounting ledger dataset
const ledgerDetails = ref({
  remittances: 130500,
  miscIncome: 4500,
  maintenance: 16200,
  spareParts: 8900,
  insuranceFees: 12000
})

// Compute operating totals
const plMetrics = computed(() => {
  const grossRevenue = ledgerDetails.value.remittances + ledgerDetails.value.miscIncome
  const totalExpenses = ledgerDetails.value.maintenance + ledgerDetails.value.spareParts + ledgerDetails.value.insuranceFees
  const netProfit = grossRevenue - totalExpenses
  const margin = grossRevenue > 0 ? Math.round((netProfit / grossRevenue) * 100) : 0

  return { grossRevenue, totalExpenses, netProfit, margin }
})

function handlePrint() {
  printReportSection('profit-loss-statement-print', 'TukTrack-Profit-Loss')
  toast.info('Forwarding profit statement to print layout engine.')
}

function handleExport() {
  const exportRows = [
    { LedgerCategory: 'Revenue: Remittances', Amount: ledgerDetails.value.remittances },
    { LedgerCategory: 'Revenue: Miscellaneous', Amount: ledgerDetails.value.miscIncome },
    { LedgerCategory: 'Expense: Maintenance', Amount: -ledgerDetails.value.maintenance },
    { LedgerCategory: 'Expense: Spare Parts', Amount: -ledgerDetails.value.spareParts },
    { LedgerCategory: 'Expense: Insurance & Fees', Amount: -ledgerDetails.value.insuranceFees },
    { LedgerCategory: 'Net Operating Income Total', Amount: plMetrics.value.netProfit }
  ]

  try {
    downloadCSV(exportRows, ['Ledger Line Item Category', 'Financial Value Amount (KES)'], ['LedgerCategory', 'Amount'], 'Profit_Loss_Statement_Extract')
    toast.success('P&L matrix compiled successfully to disk spreadsheet format.')
  } catch (err) {
    toast.error('Failed to pipe data structure to CSV stream.')
  }
}
</script>