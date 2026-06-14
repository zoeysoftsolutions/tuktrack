<template>
  <div class="space-y-6 p-1">

    <div class="bg-gray-900 border border-gray-800 rounded-xl p-4 shadow-sm">
      <div class="flex flex-wrap items-center gap-6">

        <div class="flex items-center gap-3">
          <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Rickshaw</span>
          <select v-model="selectedPlate" @change="onPlateChange" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500 transition-colors">
            <option value="all">All Fleet</option>
            <option v-for="tuk in fleetList" :key="tuk.plateNumber" :value="tuk.plateNumber">
              {{ tuk.plateNumber }} — {{ tuk.driverName }}
            </option>
          </select>
        </div>

        <div class="hidden md:block h-6 w-px bg-gray-800"></div>

        <div class="flex items-center gap-3">
          <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Period</span>
          <select v-model="selectedPeriod" @change="onPeriodChange" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500 transition-colors">
            <option value="today">Today</option>
            <option value="week">Last Week</option>
            <option value="month">Last Month</option>
            <option value="year">Last Year</option>
            <option value="custom">Custom</option>
          </select>
        </div>

        <div class="flex flex-wrap items-center gap-4 sm:ml-auto">
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-500 uppercase">From</span>
            <input
              type="date"
              v-model="dateFrom"
              @change="onCustomRangeChange"
              :readonly="selectedPeriod !== 'custom'"
              class="bg-gray-950 border rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none transition-all"
              :class="selectedPeriod === 'custom' ? 'border-gray-800 focus:border-teal-500' : 'border-gray-800/40 text-gray-500 cursor-not-allowed bg-gray-950/50'"
            />
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-500 uppercase">To</span>
            <input
              type="date"
              v-model="dateTo"
              @change="onCustomRangeChange"
              :readonly="selectedPeriod !== 'custom'"
              :max="todayStr"
              class="bg-gray-950 border rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none transition-all"
              :class="selectedPeriod === 'custom' ? 'border-gray-800 focus:border-teal-500' : 'border-gray-800/40 text-gray-500 cursor-not-allowed bg-gray-950/50'"
            />
          </div>
        </div>

      </div>
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-20 space-y-4 text-gray-400">
      <svg class="animate-spin h-8 w-8 text-teal-500" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
      </svg>
      <span class="text-sm font-medium tracking-wide">Loading dashboard insights…</span>
    </div>

    <template v-else>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        <div class="relative overflow-hidden bg-gray-900 border border-gray-800 border-l-4 border-l-teal-500 rounded-xl p-5 shadow-sm">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Total Remittance</div>
          <div class="text-2xl font-bold text-gray-100 mt-2">
            <span class="text-xs text-teal-500 font-medium mr-0.5">KSh</span>{{ stats.remittances.toLocaleString() }}
          </div>
          <div class="text-xs text-gray-500 mt-1">{{ periodLabel }}</div>
          <div class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800">
            <i data-lucide="banknote" class="w-10 h-10 stroke-[1.25]"></i>
          </div>
        </div>

        <div class="relative overflow-hidden bg-gray-900 border border-gray-800 border-l-4 border-l-amber-500 rounded-xl p-5 shadow-sm">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Total Expenses</div>
          <div class="text-2xl font-bold text-gray-100 mt-2">
            <span class="text-xs text-amber-500 font-medium mr-0.5">KSh</span>{{ stats.expenses.toLocaleString() }}
          </div>
          <div class="text-xs text-gray-500 mt-1">{{ periodLabel }}</div>
          <div class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800">
            <i data-lucide="receipt" class="w-10 h-10 stroke-[1.25]"></i>
          </div>
        </div>

        <div class="relative overflow-hidden bg-gray-900 border border-gray-800 border-l-4 rounded-xl p-5 shadow-sm"
             :class="stats.shortfall > 0 ? 'border-l-red-500' : 'border-l-emerald-500'">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            {{ stats.shortfall > 0 ? 'Shortfall Collection' : 'Target Surplus' }}
          </div>
          <div class="text-2xl font-bold text-gray-100 mt-2">
            <span class="text-xs font-medium mr-0.5" :class="stats.shortfall > 0 ? 'text-red-400' : 'text-emerald-400'">KSh</span>{{ Math.abs(stats.shortfall).toLocaleString() }}
          </div>
          <div class="text-xs mt-1 font-medium" :class="stats.shortfall > 0 ? 'text-red-400/80' : 'text-emerald-400/80'">
            {{ stats.shortfall > 0 ? 'Under set targets' : 'Exceeds base target' }}
          </div>
          <div class="absolute right-4 top-1/2 -translate-y-1/2" :class="stats.shortfall > 0 ? 'text-red-950/40' : 'text-emerald-950/40'">
            <i :data-lucide="stats.shortfall > 0 ? 'alert-triangle' : 'check-circle-2'" class="w-10 h-10 stroke-[1.25]"></i>
          </div>
        </div>

        <div class="relative overflow-hidden bg-gray-900 border border-gray-800 border-l-4 border-l-emerald-500 rounded-xl p-5 shadow-sm">
          <div class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Net Profit</div>
          <div class="text-2xl font-bold text-gray-100 mt-2">
            <span class="text-xs text-emerald-500 font-medium mr-0.5">KSh</span>{{ stats.netRevenue.toLocaleString() }}
          </div>
          <div class="text-xs text-gray-500 mt-1">After direct operating deductions</div>
          <div class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-800">
            <i data-lucide="trending-up" class="w-10 h-10 stroke-[1.25]"></i>
          </div>
        </div>

      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div class="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col">
          <div class="flex items-start justify-between pb-4 border-b border-gray-800/60 mb-4">
            <div>
              <h3 class="text-sm font-semibold text-gray-200">Financial Trend Lines</h3>
              <p class="text-xs text-gray-500 mt-0.5">Remittances · Expenses · Avg Daily Net — {{ periodLabel }}</p>
            </div>
            <router-link to="/remittances" class="text-xs font-medium text-teal-400 hover:text-teal-300 hover:underline transition-colors">Full Ledger →</router-link>
          </div>
          <div class="relative h-56 w-full">
            <canvas ref="performanceCanvas"></canvas>
          </div>
        </div>

        <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col">
          <div class="flex items-start justify-between pb-4 border-b border-gray-800/60 mb-4">
            <div>
              <h3 class="text-sm font-semibold text-gray-200">Expense Distribution</h3>
              <p class="text-xs text-gray-500 mt-0.5">Grouped by category</p>
            </div>
            <router-link to="/expenses" class="text-xs font-medium text-amber-400 hover:text-amber-300 hover:underline transition-colors">Details →</router-link>
          </div>
          <div class="relative h-56 w-full flex items-center justify-center">
            <canvas ref="expensesCanvas"></canvas>
            <div v-if="filteredExpenses.length === 0" class="absolute inset-0 flex items-center justify-center bg-gray-900/90 text-xs text-gray-500 font-medium tracking-wide">
              No entries filed for this range
            </div>
          </div>
        </div>

      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col h-fit">
          <div class="flex items-center justify-between pb-4 border-b border-gray-800/60 mb-4">
            <div class="flex items-center gap-2">
              <i data-lucide="bell-ring" class="w-4 h-4 text-red-400"></i>
              <h3 class="text-sm font-semibold text-gray-200">Urgent Field Issues</h3>
            </div>
            <span class="text-xs bg-red-950/60 text-red-400 border border-red-900/50 font-medium px-2 py-0.5 rounded-full">
              {{ filteredAlerts.length }} items
            </span>
          </div>

          <div class="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            <div v-for="alert in visibleAlerts" :key="alert.id"
                 class="flex gap-3 p-3 border rounded-xl bg-gray-950/40 transition-colors"
                 :class="alert.type === 'danger' ? 'border-red-900/40 hover:bg-red-950/10' : 'border-amber-900/40 hover:bg-amber-950/10'">
              <div class="shrink-0 mt-0.5" :class="alert.type === 'danger' ? 'text-red-400' : 'text-amber-400'">
                <i :data-lucide="alert.icon" class="w-4 h-4"></i>
              </div>
              <div class="flex-1 space-y-1">
                <div class="text-xs font-bold text-gray-200 flex justify-between">
                  <span>{{ alert.title }}</span>
                  <span class="font-mono text-[10px] text-teal-400 bg-teal-950/50 px-1.5 py-0.2 rounded border border-teal-900/30">{{ alert.plate }}</span>
                </div>
                <p class="text-xs text-gray-400 leading-normal">{{ alert.message }}</p>
              </div>
            </div>

            <div v-if="filteredAlerts.length === 0" class="text-center py-10 text-xs text-gray-500 border border-dashed border-gray-800 rounded-xl">
              ✓ Systems green. No active asset logs.
            </div>
          </div>

          <button v-if="filteredAlerts.length > 3" class="w-full text-center mt-4 text-xs font-semibold text-gray-400 bg-gray-800/40 hover:bg-gray-800 hover:text-gray-200 py-2 rounded-lg transition-colors border border-gray-800">
            + {{ filteredAlerts.length - 3 }} More Notifications
          </button>
        </div>

        <div class="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-5 flex flex-col">
          <div class="flex flex-wrap items-center justify-between pb-4 border-b border-gray-800/60 gap-4 mb-4">
            <h3 class="text-sm font-semibold text-gray-200">Recent Stream Operations</h3>
            <div class="flex items-center gap-3">
              <select v-model="txTypeFilter" class="bg-gray-950 border border-gray-800 rounded-md px-2 py-1 text-xs text-gray-300 focus:outline-none focus:border-teal-500">
                <option value="all">All Channels</option>
                <option value="remittance">Remittances Only</option>
                <option value="expense">Expenses Only</option>
              </select>
            </div>
          </div>

          <div class="flex border-b border-gray-800 mb-4 gap-2">
            <button v-for="tab in ['all', 'expense', 'remittance']" :key="tab"
                    @click="txTypeFilter = tab"
                    class="text-xs font-medium px-4 py-2 border-b-2 capitalize transition-all"
                    :class="txTypeFilter === tab ? 'border-teal-500 text-teal-400 bg-teal-950/10' : 'border-transparent text-gray-400 hover:text-gray-200'">
              {{ tab }}
            </button>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="text-gray-500 border-b border-gray-800">
                  <th class="pb-2 font-semibold">Description / Category</th>
                  <th class="pb-2 font-semibold">Date Filings</th>
                  <th class="pb-2 font-semibold">Asset Frame</th>
                  <th class="pb-2 font-semibold text-right">Volume Context</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-gray-800/60">
                <tr v-for="tx in visibleTransactions" :key="tx.id" class="hover:bg-gray-950/30 transition-colors">
                  <td class="py-3 flex items-center gap-2 font-medium text-gray-200">
                    <span class="px-1.5 py-0.5 rounded text-[9px] font-bold tracking-wider uppercase border"
                          :class="tx.amount > 0 ? 'bg-teal-950/60 border-teal-800 text-teal-400' : 'bg-amber-950/60 border-amber-800 text-amber-400'">
                      {{ tx.amount > 0 ? 'IN' : 'OUT' }}
                    </span>
                    {{ tx.category }}
                  </td>
                  <td class="py-3 text-gray-400 font-mono">{{ tx.date }}</td>
                  <td class="py-3 text-gray-400 font-mono">{{ tx.plate }}</td>
                  <td class="py-3 text-right font-mono font-bold" :class="tx.amount > 0 ? 'text-teal-400' : 'text-amber-500'">
                    {{ tx.amount > 0 ? '+' : '' }}{{ tx.amount.toLocaleString() }}
                  </td>
                </tr>
                <tr v-if="visibleTransactions.length === 0">
                  <td colspan="4" class="py-8 text-center text-gray-500 font-medium border border-dashed border-gray-800 rounded-xl">
                    No matching operational ledgers returned.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="flex items-center justify-between border-t border-gray-800/60 mt-auto pt-4 gap-4">
            <router-link to="/expenses" class="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5">
              <i data-lucide="receipt" class="w-3.5 h-3.5"></i> Expense Module
            </router-link>
            <router-link to="/remittances" class="text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-1.5">
              <i data-lucide="banknote" class="w-3.5 h-3.5"></i> Remittance Module
            </router-link>
          </div>
        </div>

      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import Chart from 'chart.js/auto'
import {
  listAllRickshaws,
  listRickshawsWithCurrentOperator,
  listAllRemittancesInDateRange,      
  listExpensesByDateRange,
  getDashboardSystemAlerts,
} from '../generated/dataconnect'

/* ─── State ──────────────────────────────────────────────────────────── */

const loading        = ref(true)
const selectedPlate  = ref('all')
const selectedPeriod = ref('month')
const txTypeFilter   = ref('all')
const dateFrom       = ref('')
const dateTo         = ref('')
const todayStr       = ref(new Date().toISOString().split('T')[0])

const performanceCanvas = ref(null)
const expensesCanvas    = ref(null)

let lineChart      = null
let doughnutChart  = null

const rickshawsRaw   = ref([])
const rickshawsWithOps = ref([])
const remittancesRaw = ref([])
const expensesRaw    = ref([])
const incidentsRaw   = ref([])
const insuranceRaw   = ref([])
const operatorAlerts = ref([])

const fmt = (d) => d.toISOString().split('T')[0]

const getPeriodRange = () => {
  const now = new Date()
  // Cap end to right now — never into the future
  const end = new Date(now)
  let start = new Date(now)

  switch (selectedPeriod.value) {
    case 'today':
      start.setHours(0, 0, 0, 0)
      break
    case 'week': {
      const day = (now.getDay() + 6) % 7
      start.setDate(now.getDate() - day)
      start.setHours(0, 0, 0, 0)
      break
    }
    case 'month':
      start = new Date(now.getFullYear(), now.getMonth(), 1)
      break
    case 'year':
      start = new Date(now.getFullYear(), 0, 1)
      break
    case 'custom':
      if (dateFrom.value && dateTo.value) {
        // Clamp the custom end date to today max
        const customEnd = new Date(dateTo.value + 'T23:59:59')
        return {
          start: new Date(dateFrom.value + 'T00:00:00'),
          end:   customEnd > now ? now : customEnd
        }
      }
      break
  }
  return { start, end }
}

// Days elapsed for expected remittance calculation.
// Rule: 9pm cutoff — today only counts after 21:00; otherwise calculation goes up to yesterday.
const periodDays = computed(() => {
  const { start, end } = getPeriodRange()
  const now = new Date()

  // Total calendar days in range (end is already capped to now)
  let daysDiff = Math.max(0, Math.round((end - start) / 86400000))

  // If the range touches today, apply the 9pm rule
  const isIncludingToday = fmt(end) === fmt(now)
  if (isIncludingToday && now.getHours() < 21) {
    // Before 9pm: today hasn't closed, so exclude it from expected collection
    daysDiff = Math.max(0, daysDiff - 1)
  }
  return daysDiff
})

/* ─── Refactored Multiline Trend Chart Matrix ────────────────────────── */

const getLineData = () => {
  const { labels, buckets } = buildBuckets()

  const remittancePoints    = []
  const expensePoints       = []
  const netProfitPoints     = []

  let cumulativeRemittances = 0
  let cumulativeExpenses    = 0
  let daysElapsed           = 0

  buckets.forEach(({ from, to }) => {
    const bucketRemittance = filteredRemittances.value
      .filter(r => {
        const d = new Date(r.paymentDate + 'T00:00:00')
        return d >= from && d < to
      })
      .reduce((a, r) => a + (r.amountPaid ?? 0), 0)

    const bucketExpense = filteredExpenses.value
      .filter(e => {
        const d = new Date(e.expenseDate + 'T00:00:00')
        return d >= from && d < to
      })
      .reduce((a, e) => a + (e.amount ?? 0), 0)

    remittancePoints.push(bucketRemittance)
    expensePoints.push(bucketExpense)

    cumulativeRemittances += bucketRemittance
    cumulativeExpenses    += bucketExpense
    daysElapsed++

    // Net profit = (total remittances so far − total expenses so far) / days elapsed
    // This gives the average daily net across the period up to this point
    const rollingNetProfit = daysElapsed > 0
      ? (cumulativeRemittances - cumulativeExpenses) / daysElapsed
      : 0

    netProfitPoints.push(Math.round(rollingNetProfit))
  })

  return {
    labels,
    datasets: [
      {
        label: 'Remittances',
        data: remittancePoints,
        borderColor: '#0d9488',
        backgroundColor: '#0d948812',
        borderWidth: 2,
        tension: 0.3,
        fill: false,
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#0d9488',
      },
      {
        label: 'Expenses',
        data: expensePoints,
        borderColor: '#f59e0b',
        backgroundColor: '#f59e0b12',
        borderWidth: 2,
        tension: 0.3,
        fill: false,
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#f59e0b',
      },
      {
        label: 'Avg Daily Net Profit',
        data: netProfitPoints,
        borderColor: '#10b981',
        backgroundColor: 'transparent',
        borderWidth: 2.5,
        borderDash: [5, 4],
        tension: 0.2,
        fill: false,
        pointRadius: 2,
        pointHoverRadius: 4,
        pointBackgroundColor: '#10b981',
      }
    ]
  }
}

/* ─── Period Helpers ─────────────────────────────────────────────────── */

const periodLabel = computed(() => ({
  today:  'Today',
  week:   'This Week',
  month:  'This Month',
  year:   'This Year',
  custom: (dateFrom.value && dateTo.value) ? `${dateFrom.value} → ${dateTo.value}` : 'Custom Range'
}[selectedPeriod.value] ?? 'This Month'))

const activeTuksInPeriod = computed(() => {
  const plates = new Set(filteredRemittances.value.map(r => r.rickshaw?.plateNumber).filter(Boolean))
  if (selectedPlate.value !== 'all') return plates.size || (rickshawsRaw.value.find(r => r.plateNumber === selectedPlate.value) ? 1 : 0)
  return plates.size || rickshawsRaw.value.length
})

/* ─── DOM Icon Trigger ────────────────────────────────────────────────── */

function renderIcons() {
  nextTick(() => { if (window.lucide) window.lucide.createIcons() })
}

/* ─── Core Data Query Context ────────────────────────────────────────── */

const fetchData = async () => {
  loading.value = true
  try {
    const { start, end } = getPeriodRange()
    const startDate = fmt(start)
    const endDate   = fmt(end)
    const today     = fmt(new Date())

    const warningDate = new Date()
    warningDate.setDate(warningDate.getDate() + 30)
    const insuranceWarningDate = fmt(warningDate)

    const [rickshawRes, rickshawOpsRes, remittanceRes, expenseRes, alertRes] = await Promise.all([
      listAllRickshaws(),
      listRickshawsWithCurrentOperator(),
      listAllRemittancesInDateRange({ startDate, endDate }),  // ← fixed call
      listExpensesByDateRange({ startDate, endDate }),
      getDashboardSystemAlerts({ today, insuranceWarningDate }),
    ])

    rickshawsRaw.value     = rickshawRes.data?.rickshaws         ?? []
    rickshawsWithOps.value = rickshawOpsRes.data?.rickshaws      ?? []
    remittancesRaw.value   = remittanceRes.data?.remittances     ?? []
    expensesRaw.value      = expenseRes.data?.expenses           ?? []
    insuranceRaw.value     = alertRes.data?.insuranceCovers      ?? []
    incidentsRaw.value     = alertRes.data?.incidents            ?? []
    operatorAlerts.value   = alertRes.data?.operators            ?? []
  } catch (err) {
    console.error('Data Connect layout fetch failure:', err)
  } finally {
    loading.value = false
    renderIcons()
  }
}

/* ─── Filters & Actions ──────────────────────────────────────────────── */

const onPeriodChange = async () => {
  if (selectedPeriod.value !== 'custom') {
    const { start, end } = getPeriodRange()
    dateFrom.value = fmt(start)
    dateTo.value   = fmt(end)
    await fetchData()
    rebuildCharts()
  }
}

const onCustomRangeChange = async () => {
  if (selectedPeriod.value === 'custom' && dateFrom.value && dateTo.value) {
    await fetchData()
    rebuildCharts()
  }
}

const onPlateChange = () => {
  rebuildCharts()
}

/* ─── Computed Projections ───────────────────────────────────────────── */

const fleetList = computed(() =>
  rickshawsWithOps.value.map(tuk => ({
    plateNumber: tuk.plateNumber,
    driverName: tuk.assignments_on_rickshaw?.find(a => !a.endDate)?.operator?.name ?? 'Unassigned'
  }))
)

const filteredRemittances = computed(() =>
  selectedPlate.value === 'all'
    ? remittancesRaw.value
    : remittancesRaw.value.filter(r => r.rickshaw?.plateNumber === selectedPlate.value)
)

const filteredExpenses = computed(() =>
  selectedPlate.value === 'all'
    ? expensesRaw.value
    : expensesRaw.value.filter(e => e.rickshaw?.plateNumber === selectedPlate.value)
)

/* ─── Business Logic Metric Projections ────────────────────────────── */

const DAILY_RATE = 1000 // Base KSh target rate per asset/day

const stats = computed(() => {
  const remittances         = filteredRemittances.value.reduce((a, r) => a + (r.amountPaid ?? 0), 0)
  const expenses            = filteredExpenses.value.reduce((a, e) => a + (e.amount ?? 0), 0)
  const netRevenue          = remittances - expenses
  const expectedRemittances = activeTuksInPeriod.value * periodDays.value * DAILY_RATE
  const shortfall           = expectedRemittances - remittances

  return { remittances, expenses, netRevenue, expectedRemittances, shortfall }
})

/* ─── Operations Ledger Transformer ──────────────────────────────────── */

const allTransactions = computed(() => {
  const rem = remittancesRaw.value.map(r => ({
    id: `rem-${r.id ?? Math.random()}`, date: r.paymentDate,
    plate: r.rickshaw?.plateNumber ?? '—',
    category: 'Remittance Collect', amount: r.amountPaid ?? 0, txType: 'remittance'
  }))
  const exp = expensesRaw.value.map(e => ({
    id: `exp-${e.id ?? Math.random()}`, date: e.expenseDate,
    plate: e.rickshaw?.plateNumber ?? 'Fleet Wide',
    category: e.category, amount: -(e.amount ?? 0), txType: 'expense'
  }))
  return [...rem, ...exp].sort((a, b) => new Date(b.date) - new Date(a.date))
})

const filteredTransactions = computed(() => {
  let tx = selectedPlate.value === 'all'
    ? allTransactions.value
    : allTransactions.value.filter(t => t.plate === selectedPlate.value)
  if (txTypeFilter.value !== 'all') tx = tx.filter(t => t.txType === txTypeFilter.value)
  return tx
})

const visibleTransactions = computed(() => filteredTransactions.value.slice(0, 5))

/* ─── Incident Logs Alerts Transformer ─────────────────────────────────── */

const allAlerts = computed(() => {
  const alerts = []
  const today  = new Date()

  incidentsRaw.value.forEach(inc => {
    alerts.push({
      id: `inc-${inc.id}`, plate: inc.rickshaw?.plateNumber ?? '—',
      type: 'danger', icon: 'alert-octagon', title: inc.type, message: inc.description
    })
  })

  insuranceRaw.value.forEach(c => {
    const exp = new Date(c.insuranceExpiry)
    alerts.push({
      id: `ins-${c.id ?? c.insurancePolicy}`, plate: c.rickshaw?.plateNumber ?? '—',
      type: exp < today ? 'danger' : 'warning',
      icon: 'shield-alert',
      title: exp < today ? 'Insurance Expired' : 'Insurance Renewal Window',
      message: `Coverage deadline: ${c.insuranceExpiry}`
    })
  })

  operatorAlerts.value.forEach(op => {
    const exp = new Date(op.licenseExpiry)
    alerts.push({
      id: `lic-${op.id ?? op.name}`, plate: '—',
      type: exp < today ? 'danger' : 'warning', icon: 'file-warning',
      title: exp < today ? 'Operator License Expired' : 'Permit Expiry Pending',
      message: `${op.name} PSV Class — Expiry: ${op.licenseExpiry}`
    })
  })
  return alerts
})

const filteredAlerts  = computed(() =>
  selectedPlate.value === 'all' ? allAlerts.value
    : allAlerts.value.filter(a => a.plate === selectedPlate.value)
)
const visibleAlerts   = computed(() => filteredAlerts.value.slice(0, 3))

/* ─── Timeline Chart Generators ─────────────────────────────────────── */

const buildBuckets = () => {
  const { start, end } = getPeriodRange()
  const labels  = []
  const buckets = []
  const msDay   = 86400000
  const spanDays = Math.round((end - start) / msDay)
  const MONTHS  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const DAYS    = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

  if (selectedPeriod.value === 'today') {
    for (let h = 0; h < 24; h += 3) {
      const from = new Date(start); from.setHours(h, 0, 0, 0)
      const to   = new Date(from);  to.setHours(h + 3, 0, 0, 0)
      labels.push(`${String(h).padStart(2,'0')}:00`)
      buckets.push({ from, to })
    }
  } else if (selectedPeriod.value === 'week') {
    for (let i = 0; i < 7; i++) {
      const from = new Date(start); from.setDate(start.getDate() + i)
      const to   = new Date(from);  to.setDate(from.getDate() + 1)
      labels.push(DAYS[from.getDay()])
      buckets.push({ from, to })
    }
  } else if (spanDays <= 60) {
    for (let i = 0; i < spanDays; i++) {
      const from = new Date(start); from.setDate(start.getDate() + i)
      const to   = new Date(from);  to.setDate(from.getDate() + 1)
      labels.push(`${from.getDate()} ${MONTHS[from.getMonth()]}`)
      buckets.push({ from, to })
    }
  } else {
    let cur = new Date(start.getFullYear(), start.getMonth(), 1)
    while (cur <= end) {
      const next = new Date(cur.getFullYear(), cur.getMonth() + 1, 1)
      labels.push(MONTHS[cur.getMonth()])
      buckets.push({ from: new Date(cur), to: new Date(next) })
      cur = next
    }
  }
  return { labels, buckets }
}

const getDoughnutData = () => {
  const totals = {}
  filteredExpenses.value.forEach(e => {
    totals[e.category] = (totals[e.category] ?? 0) + (e.amount ?? 0)
  })
  const labels = Object.keys(totals)
  const data   = Object.values(totals)
  const COLORS = ['#0d9488','#f59e0b','#ef4444','#6366f1','#10b981','#f97316','#475569']
  return {
    labels:   labels.length ? labels : ['No Submissions'],
    datasets: [{
      data:            data.length ? data : [1],
      backgroundColor: COLORS.slice(0, Math.max(labels.length, 1)),
      borderWidth:     2,
      borderColor:     '#111827',
      hoverBorderColor:'#1f2937'
    }]
  }
}

/* ─── Chart Canvas Orchestration ────────────────────────────────────── */

const destroyCharts = () => {
  lineChart?.destroy();     lineChart     = null
  doughnutChart?.destroy(); doughnutChart = null
}

const createCharts = () => {
  if (!performanceCanvas.value || !expensesCanvas.value) return

  const borderCfg = '#1f2937'
  const textCfg   = '#9ca3af'

  lineChart = new Chart(performanceCanvas.value, {
    type: 'line',
    data: getLineData(),
    options: {
      responsive:          true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top', labels: { boxWidth: 8, color: textCfg, font: { size: 11 } } },
        tooltip: {
          backgroundColor: '#111827', titleColor: '#f3f4f6', bodyColor: '#9ca3af',
          borderColor: '#374151', borderWidth: 1, padding: 8,
          callbacks: { label: ctx => `  ${ctx.dataset.label}: KSh ${Math.round(ctx.parsed.y).toLocaleString()}` }
        }
      },
      scales: {
        y: {
          beginAtZero: true, grid: { color: borderCfg },
          ticks: { color: textCfg, font: { size: 10 }, callback: v => 'KSh ' + Number(v).toLocaleString() },
          border: { display: false }
        },
        x: {
          grid: { display: false },
          ticks: { color: textCfg, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 },
          border: { display: false }
        }
      }
    }
  })

  doughnutChart = new Chart(expensesCanvas.value, {
    type: 'doughnut',
    data: getDoughnutData(),
    options: {
      responsive:          true,
      maintainAspectRatio: false,
      cutout:              '70%',
      plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 8, color: textCfg, padding: 12, font: { size: 10 } } },
        tooltip: {
          backgroundColor: '#111827', titleColor: '#f3f4f6', bodyColor: '#9ca3af',
          borderColor: '#374151', borderWidth: 1,
          callbacks: { label: ctx => `  KSh ${ctx.parsed.toLocaleString()}` }
        }
      }
    }
  })
}

const rebuildCharts = async () => {
  await nextTick()
  destroyCharts()
  createCharts()
  renderIcons()
}

/* ─── Lifecycles ─────────────────────────────────────────────────────── */

onMounted(async () => {
  const { start, end } = getPeriodRange()
  dateFrom.value = fmt(start)
  dateTo.value   = fmt(end)
  await fetchData()
  await nextTick()
  createCharts()
})

onBeforeUnmount(destroyCharts)
</script>