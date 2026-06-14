<template>
  <div class="space-y-6 p-1 print:p-0 print:space-y-4">
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm print:hidden">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-4">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Asset</span>
            <select v-model="selectedPlate" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500">
              <option value="all">All Fleet</option>
              <option v-for="plate in uniquePlates" :key="plate" :value="plate">{{ plate }}</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Type</span>
            <select v-model="selectedType" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500">
              <option value="all">All Channels</option>
              <option value="remittance">Remittances Only (IN)</option>
              <option value="expense">Expenses Only (OUT)</option>
            </select>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-500 uppercase">From</span>
            <input type="date" v-model="dateFrom" :max="todayStr" @change="handleDateChange" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500" />
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-500 uppercase">To</span>
            <input type="date" v-model="dateTo" :max="todayStr" @change="handleDateChange" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500" />
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button @click="printLedger" class="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-medium px-4 py-2 rounded-lg border border-gray-700 transition-colors">
            <i data-lucide="printer" class="w-4 h-4"></i> Print Report
          </button>
          <button @click="downloadCSV" class="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
            <i data-lucide="download" class="w-4 h-4"></i> Export CSV
          </button>
        </div>
      </div>
    </div>

    <div class="hidden print:block border-b border-gray-300 pb-4 mb-4 text-black">
      <h1 class="text-2xl font-bold tracking-tight">TukTrack Fleet Ledger Report</h1>
      <p class="text-sm mt-1">Period: {{ dateFrom }} to {{ dateTo }} | Asset Scope: {{ selectedPlate === 'all' ? 'Full Active Fleet' : selectedPlate }}</p>
      <p class="text-xs text-gray-500 mt-0.5">Generated on: {{ new Date().toLocaleString() }}</p>
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-20 space-y-4 text-gray-400 print:hidden">
      <svg class="animate-spin h-8 w-8 text-teal-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
      <span class="text-sm font-medium tracking-wide">Compiling asset records…</span>
    </div>

    <template v-else>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 print:grid-cols-3">
        <div class="bg-gray-900 border border-gray-800 border-l-4 border-l-teal-500 rounded-xl p-4 print:bg-white print:border-gray-300 print:text-black">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide print:text-gray-600">Total Remitted Volume</div>
          <div class="text-xl font-bold text-gray-100 mt-1 print:text-black"><span class="text-xs text-teal-500 font-medium mr-0.5 print:text-black">KSh</span>{{ summary.remittances.toLocaleString() }}</div>
        </div>
        <div class="bg-gray-900 border border-gray-800 border-l-4 border-l-amber-500 rounded-xl p-4 print:bg-white print:border-gray-300 print:text-black">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide print:text-gray-600">Total Expenses Logged</div>
          <div class="text-xl font-bold text-gray-100 mt-1 print:text-black"><span class="text-xs text-amber-500 font-medium mr-0.5 print:text-black">KSh</span>{{ summary.expenses.toLocaleString() }}</div>
        </div>
        <div class="bg-gray-900 border border-gray-800 border-l-4 border-l-emerald-500 rounded-xl p-4 print:bg-white print:border-gray-300 print:text-black">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide print:text-gray-600">Net Operational Balance</div>
          <div class="text-xl font-bold text-gray-100 mt-1 print:text-black"><span class="text-xs text-emerald-500 font-medium mr-0.5 print:text-black">KSh</span>{{ summary.net.toLocaleString() }}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 print:hidden">
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-4 h-64 flex flex-col">
          <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Resource Flow Breakdown</h3>
          <div class="relative flex-1"><canvas ref="flowCanvas"></canvas></div>
        </div>
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-4 h-64 flex flex-col">
          <h3 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category Expense Shares</h3>
          <div class="relative flex-1">
            <canvas ref="categoryCanvas"></canvas>
            <div v-if="expenseDistribution.length === 0" class="absolute inset-0 flex items-center justify-center text-xs text-gray-500 font-medium">No expense footprint matches criteria</div>
          </div>
        </div>
      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 overflow-hidden print:bg-white print:border-none print:p-0">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse print:text-black">
            <thead>
              <tr class="text-gray-500 border-b border-gray-800 font-semibold print:text-gray-700 print:border-gray-400">
                <th class="pb-3">Transaction ID / Context</th>
                <th class="pb-3">Filing Date</th>
                <th class="pb-3">Asset Frame</th>
                <th class="pb-3">Category Allocation</th>
                <th class="pb-3 text-right">Debit (Out)</th>
                <th class="pb-3 text-right">Credit (In)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-800/60 print:divide-gray-300">
              <tr v-for="tx in filteredLedger" :key="tx.id" class="hover:bg-gray-950/30 print:hover:bg-transparent transition-colors">
                <td class="py-3 font-medium text-gray-200 print:text-black font-mono">
                  {{ tx.reference }}
                </td>
                <td class="py-3 text-gray-400 print:text-black font-mono">{{ tx.date }}</td>
                <td class="py-3 text-gray-400 print:text-black font-mono">{{ tx.plate }}</td>
                <td class="py-3 text-gray-300 print:text-black font-medium">
                  <span class="print:hidden px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider border mr-2"
                        :class="tx.type === 'remittance' ? 'bg-teal-950/60 border-teal-800 text-teal-400' : 'bg-amber-950/60 border-amber-800 text-amber-400'">
                    {{ tx.type === 'remittance' ? 'IN' : 'OUT' }}
                  </span>
                  {{ tx.category }}
                </td>
                <td class="py-3 text-right font-mono font-bold text-amber-500 print:text-black">
                  {{ tx.type === 'expense' ? tx.amount.toLocaleString() : '—' }}
                </td>
                <td class="py-3 text-right font-mono font-bold text-teal-400 print:text-black">
                  {{ tx.type === 'remittance' ? tx.amount.toLocaleString() : '—' }}
                </td>
              </tr>
              <tr v-if="filteredLedger.length === 0">
                <td colspan="6" class="py-12 text-center text-gray-500 font-medium border border-dashed border-gray-800 rounded-xl print:text-black print:border-gray-300">
                  No matching entries returned for this structural scope.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import Chart from 'chart.js/auto'
import { getLedgerReport, listAllRickshaws } from '../generated/dataconnect'

const loading = ref(true)
const selectedPlate = ref('all')
const selectedType = ref('all')

const fmt = (d) => d.toISOString().split('T')[0]
const today = new Date()
const todayStr = fmt(today)

// Default range: First of month to today
const dateFrom = ref(fmt(new Date(today.getFullYear(), today.getMonth(), 1)))
const dateTo = ref(todayStr)

const flowCanvas = ref(null)
const categoryCanvas = ref(null)
let flowChart = null
let categoryChart = null

const remittancesRaw = ref([])
const expensesRaw = ref([])
const uniquePlates = ref([])

function renderIcons() {
  nextTick(() => { if (window.lucide) window.lucide.createIcons() })
}

const fetchData = async () => {
  loading.value = true
  try {
    const [ledgerRes, fleetRes] = await Promise.all([
      getLedgerReport({ startDate: dateFrom.value, endDate: dateTo.value }),
      listAllRickshaws()
    ])
    remittancesRaw.value = ledgerRes.data?.remittances ?? []
    expensesRaw.value = ledgerRes.data?.expenses ?? []
    uniquePlates.value = (fleetRes.data?.rickshaws ?? []).map(r => r.plateNumber)
  } catch (err) {
    console.error('Ledger context pulling error:', err)
  } finally {
    loading.value = false
    renderIcons()
    nextTick(buildCharts)
  }
}

const handleDateChange = () => {
  if (new Date(dateFrom.value) > new Date(todayStr)) dateFrom.value = todayStr
  if (new Date(dateTo.value) > new Date(todayStr)) dateTo.value = todayStr
  fetchData()
}

const comprehensiveLedger = computed(() => {
  const items = []
  remittancesRaw.value.forEach(r => {
    items.push({
      id: `rem-${r.id}`,
      reference: r.mpesaConfirmationCode ?? r.id.substring(0,8).toUpperCase(),
      date: r.paymentDate,
      plate: r.rickshaw?.plateNumber ?? '—',
      category: 'Remittance Receipt',
      amount: r.amountPaid,
      type: 'remittance'
    })
  })
  expensesRaw.value.forEach(e => {
    items.push({
      id: `exp-${e.id}`,
      reference: e.id.substring(0,8).toUpperCase(),
      date: e.expenseDate,
      plate: e.rickshaw?.plateNumber ?? 'Fleet Wide',
      category: `${e.category} — ${e.description}`,
      amount: e.amount,
      type: 'expense'
    })
  })
  return items.sort((a, b) => new Date(b.date) - new Date(a.date))
})

const filteredLedger = computed(() => {
  return comprehensiveLedger.value.filter(tx => {
    const plateMatch = selectedPlate.value === 'all' || tx.plate === selectedPlate.value
    const typeMatch = selectedType.value === 'all' || tx.type === selectedType.value
    return plateMatch && typeMatch
  })
})

const summary = computed(() => {
  let remittances = 0
  let expenses = 0
  filteredLedger.value.forEach(t => {
    if (t.type === 'remittance') remittances += t.amount
    else expenses += t.amount
  })
  return { remittances, expenses, net: remittances - expenses }
})

const expenseDistribution = computed(() => {
  const mapping = {}
  filteredLedger.value.filter(t => t.type === 'expense').forEach(e => {
    const cleanCategory = e.category.split('—')[0].trim()
    mapping[cleanCategory] = (mapping[cleanCategory] ?? 0) + e.amount
  })
  return Object.entries(mapping).map(([label, value]) => ({ label, value }))
})

const buildCharts = () => {
  if (!flowCanvas.value || !categoryCanvas.value) return
  if (flowChart) flowChart.destroy()
  if (categoryChart) categoryChart.destroy()

  const fontColor = '#9ca3af'
  const gridColor = '#1f2937'

  flowChart = new Chart(flowCanvas.value, {
    type: 'bar',
    data: {
      labels: ['Inflow (Remittance)', 'Outflow (Expenses)'],
      datasets: [{
        data: [summary.value.remittances, summary.value.expenses],
        backgroundColor: ['#0d9488', '#f59e0b'],
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { grid: { color: gridColor }, ticks: { color: fontColor } },
        x: { grid: { display: false }, ticks: { color: fontColor } }
      }
    }
  })

  categoryChart = new Chart(categoryCanvas.value, {
    type: 'pie',
    data: {
      labels: expenseDistribution.value.map(d => d.label),
      datasets: [{
        data: expenseDistribution.value.map(d => d.value),
        backgroundColor: ['#ef4444', '#f59e0b', '#6366f1', '#10b981', '#f97316', '#a855f7']
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { color: fontColor, boxWidth: 10 } } }
    }
  })
}

const downloadCSV = () => {
  let content = 'Transaction ID,Date,Plate,Category,Type,Debit (Out),Credit (In)\n'
  filteredLedger.value.forEach(tx => {
    const dr = tx.type === 'expense' ? tx.amount : 0
    const cr = tx.type === 'remittance' ? tx.amount : 0
    content += `"${tx.reference}","${tx.date}","${tx.plate}","${tx.category}","${tx.type}",${dr},${cr}\n`
  })
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.setAttribute('href', url)
  link.setAttribute('download', `TukTrack_Ledger_${dateFrom.value}_to_${dateTo.value}.csv`)
  link.click()
}

const printLedger = () => { window.print() }

onMounted(fetchData)
</script>

<style scoped>
@media print {
  body { background: white; color: black; }
  .print\:hidden { display: none !important; }
  .print\:block { display: block !important; }
  .print\:border-gray-300 { border-color: #d1d5db !important; }
  .print\:divide-gray-300 > :not([hidden]) ~ :not([hidden]) { border-color: #d1d5db !important; }
}
</style>