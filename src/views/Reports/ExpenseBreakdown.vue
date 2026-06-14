<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Expense Categorization Breakdown</h2>
        <p class="text-sm text-gray-400">Analyze macro expenditure categories, tracking spare parts costs and maintenance overhead across the fleet.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Ledger</span>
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
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Category Filter</label>
        <select 
          v-model="filters.category" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Operating Categories</option>
          <option value="Mechanical Repairs">Mechanical Repairs</option>
          <option value="Spare Parts Inventory">Spare Parts Inventory</option>
          <option value="Insurance Renewal">Insurance Renewal</option>
          <option value="Regulatory Permitting">Regulatory Permitting</option>
        </select>
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Timeline Start</label>
        <input 
          type="date" 
          v-model="filters.startDate" 
          class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500 w-full sm:w-44"
        />
      </div>

      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Timeline End</label>
        <input 
          type="date" 
          v-model="filters.endDate" 
          class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500 w-full sm:w-44"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Aggregated Outflow</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ formatCurrency(summaryTotals.total) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Workshop Repairs Allocation</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ formatCurrency(summaryTotals.repairs) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Spare Parts Procurement</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ formatCurrency(summaryTotals.parts) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Compliance & Underwriting</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ formatCurrency(summaryTotals.compliance) }}</p>
      </div>
    </div>

    <div id="expense-breakdown-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div class="px-5 py-4 border-b border-gray-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Itemized Operational Expenditure Ledger</h3>
          <p class="text-xs text-gray-500 mt-0.5">Filtered Active Period: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}</p>
        </div>
        <span class="text-xs font-mono text-rose-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Debit Ledger Balance Account Locked
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3">Transaction Date</th>
              <th class="px-5 py-3">Log Category</th>
              <th class="px-5 py-3">Expense Target / Description</th>
              <th class="px-5 py-3 font-mono">Linked Asset</th>
              <th class="px-5 py-3 text-right">Debit Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredExpenses.length === 0">
              <td colspan="5" class="text-center py-8 text-gray-500">
                No itemized corporate expenditures match the set parameter vectors.
              </td>
            </tr>
            <tr 
              v-for="expense in filteredExpenses" 
              :key="expense.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ expense.date }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap">
                <span 
                  :class="[
                    'text-xs px-2 py-0.5 rounded border font-medium',
                    expense.category === 'Mechanical Repairs' ? 'bg-amber-500/5 text-amber-400 border-amber-500/20' :
                    expense.category === 'Spare Parts Inventory' ? 'bg-rose-500/5 text-rose-400 border-rose-500/20' :
                    'bg-teal-500/5 text-teal-400 border-teal-500/20'
                  ]"
                >
                  {{ expense.category }}
                </span>
              </td>
              <td class="px-5 py-3.5 text-gray-200 font-medium max-w-xs truncate">
                {{ expense.description }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap font-mono text-xs text-gray-400 tracking-wider">
                {{ expense.plateNumber || '— Entire Fleet' }}
              </td>
              <td class="px-5 py-3.5 whitespace-nowrap text-right font-mono font-semibold text-gray-200">
                {{ formatCurrency(expense.amount) }}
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
  category: '',
  startDate: defaultStartDate,
  endDate: defaultEndDate
})

// Mock historical PostgreSQL relational database log data points
const mockExpensesData = ref([
  { id: 'exp1', date: '2026-06-02', category: 'Mechanical Repairs', description: 'Differential gear assembly repair and optimization', plateNumber: 'KTWA 123X', amount: 8500 },
  { id: 'exp2', date: '2026-06-04', category: 'Spare Parts Inventory', description: 'Heavy-duty rear suspension shock sets (2 units)', plateNumber: 'KTWB 987Y', amount: 6400 },
  { id: 'exp3', date: '2026-06-05', category: 'Insurance Renewal', description: 'Third-party liability underwriting package premium', plateNumber: 'KTWC 456Z', amount: 12000 },
  { id: 'exp4', date: '2026-06-08', category: 'Regulatory Permitting', description: 'County parking and operational council sticker clearances', plateNumber: '', amount: 4500 },
  { id: 'exp5', date: '2026-06-09', category: 'Spare Parts Inventory', description: 'High-visibility LED headlight replacements', plateNumber: 'KTWD 555A', amount: 2500 }
])

// Filter pipeline computation engine
const filteredExpenses = computed(() => {
  return mockExpensesData.value.filter(item => {
    if (filters.value.category && item.category !== filters.value.category) return false
    return true
  })
})

// Financial reduction tracking module
const summaryTotals = computed(() => {
  let total = 0
  let repairs = 0
  let parts = 0
  let compliance = 0

  filteredExpenses.value.forEach(item => {
    total += item.amount
    if (item.category === 'Mechanical Repairs') repairs += item.amount
    else if (item.category === 'Spare Parts Inventory') parts += item.amount
    else if (item.category === 'Insurance Renewal' || item.category === 'Regulatory Permitting') compliance += item.amount
  })

  return { total, repairs, parts, compliance }
})

function handlePrint() {
  printReportSection('expense-breakdown-report-print', 'TukTrack-Expense-Breakdown')
  toast.info('Forwarding component sheet metadata to browser printing layer.')
}

function handleExport() {
  const headers = ['Date', 'Category Group', 'Line Description', 'Target Vehicle Plate', 'Value Amount']
  const keys = ['date', 'category', 'description', 'plateNumber', 'amount']
  
  try {
    downloadCSV(filteredExpenses.value, headers, keys, 'Fleet_Expense_Categorization_Extract')
    toast.success('Expense sheet compiled successfully to CSV output format.')
  } catch (err) {
    toast.error('Could not run the data spreadsheet conversion sequence.')
  }
}
</script>