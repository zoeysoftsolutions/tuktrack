<template>
  <div class="space-y-6">

    <!-- ── Page header (screen only) ── -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight" style="font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.06em;">
          Revenue Yield Analysis
        </h2>
        <p class="text-sm text-gray-400">Evaluate real-world gross collection performance against established asset lease targets.</p>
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

    <!-- ── Filters (screen only) ── -->
    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Rickshaw</label>
          <select
            v-model="filters.plateNumber"
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          >
            <option value="">All Fleet Assets</option>
            <option
              v-for="r in rickshawsStore.rickshaws"
              :key="r.plateNumber"
              :value="r.plateNumber"
            >{{ r.plateNumber }}</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Yield Range Start</label>
          <input
            type="date"
            v-model="filters.startDate"
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>

        <div>
          <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Yield Range End</label>
          <input
            type="date"
            v-model="filters.endDate"
            class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>
    </div>

    <!-- ── Loading / error state ── -->
    <div v-if="loading" class="flex items-center justify-center py-10 text-gray-400 text-sm gap-2">
      <Loader2 class="w-4 h-4 animate-spin" />
      <span>Fetching yield data from database…</span>
    </div>

    <div v-else-if="fetchError" class="bg-rose-950/30 border border-rose-800 rounded-xl px-5 py-4 text-rose-400 text-sm">
      {{ fetchError }}
    </div>

    <template v-else>

      <!-- ── Summary stat cards ── -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Expected Revenue Baseline</p>
          <p class="text-2xl font-bold font-mono text-white mt-1">{{ formatCurrency(summaryMetrics.expected) }}</p>
        </div>
        <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Actual Net Collected</p>
          <p class="text-2xl font-bold font-mono text-emerald-400 mt-1">{{ formatCurrency(summaryMetrics.actual) }}</p>
        </div>
        <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Gross Revenue Deficit</p>
          <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ formatCurrency(summaryMetrics.deficit) }}</p>
        </div>
        <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Fleet Yield Efficiency</p>
          <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ summaryMetrics.efficiency }}%</p>
        </div>
      </div>

      <!-- ── Printable report section ── -->
      <div id="revenue-yield-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">

        <!-- Print-only letterhead -->
        <div class="print-only print-letterhead">
          <div class="letterhead-logo-block">
            <!-- SVG logo mark (teal T) -->
            <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="6" fill="#00c8a0"/>
              <text x="50%" y="55%" dominant-baseline="middle" text-anchor="middle"
                    font-family="'Bebas Neue', Arial, sans-serif"
                    font-size="26" fill="#0f1117" font-weight="bold">T</text>
            </svg>
            <div class="letterhead-brand">
              <span class="letterhead-app-name">TukTrack</span>
              <span class="letterhead-tagline">Fleet Management System</span>
            </div>
          </div>
          <div class="letterhead-meta">
            <p class="letterhead-company">Zoeysoft Solutions</p>
            <p>P.O. Box 0000 – Nairobi, Kenya</p>
            <p>info@zoeysoft.co.ke &nbsp;|&nbsp; zoeysoft.co.ke</p>
            <p class="letterhead-generated">Generated: {{ printTimestamp }}</p>
          </div>
          <div class="letterhead-divider"></div>
          <div class="letterhead-report-meta">
            <p><strong>Report:</strong> Revenue Yield Analysis</p>
            <p><strong>Period:</strong> {{ formatDate(filters.startDate) }} – {{ formatDate(filters.endDate) }}</p>
            <p v-if="filters.plateNumber">
              <strong>Vehicle:</strong> {{ filters.plateNumber }}
            </p>
            <p v-else><strong>Vehicle:</strong> All Fleet Assets</p>
          </div>
        </div>
        <!-- /Print letterhead -->

        <!-- Screen table header -->
        <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900 no-print">
          <div>
            <h3 class="text-base font-semibold text-white">Asset Collection &amp; Yield Matrix</h3>
            <p class="text-xs text-gray-500 mt-0.5">
              Period: {{ formatDate(filters.startDate) }} to {{ formatDate(filters.endDate) }}
            </p>
          </div>
          <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
            Firebase Data Connect
          </span>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
                <th class="px-5 py-3">Vehicle Identifier</th>
                <th class="px-5 py-3 text-right">Target Baseline</th>
                <th class="px-5 py-3 text-right">Actual Remitted</th>
                <th class="px-5 py-3 text-right">Deficit Shortfall</th>
                <th class="px-5 py-3 text-right">Yield Efficiency Rate</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-800/60">
              <tr v-if="filteredYieldData.length === 0">
                <td colspan="5" class="text-center py-8 text-gray-500">
                  No remittance records found for the selected filters.
                </td>
              </tr>
              <tr
                v-for="row in filteredYieldData"
                :key="row.rickshawId"
                class="hover:bg-gray-900/40 transition-colors"
              >
                <td class="px-5 py-3.5 font-mono text-teal-400 tracking-wider font-semibold">
                  {{ row.plateNumber }}
                </td>
                <td class="px-5 py-3.5 text-right font-mono text-gray-300">
                  {{ formatCurrency(row.targetBaseline) }}
                </td>
                <td class="px-5 py-3.5 text-right font-mono text-emerald-400">
                  {{ formatCurrency(row.actualCollected) }}
                </td>
                <td class="px-5 py-3.5 text-right font-mono text-rose-400">
                  {{ formatCurrency(row.targetBaseline - row.actualCollected) }}
                </td>
                <td class="px-5 py-3.5 text-right font-mono font-semibold">
                  <span :class="row.yieldRate >= 90 ? 'text-emerald-400' : row.yieldRate >= 75 ? 'text-amber-400' : 'text-rose-400'">
                    {{ row.yieldRate }}%
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Print footer -->
        <div class="print-only print-footer">
          <span>TukTrack by Zoeysoft Solutions — Confidential Fleet Report</span>
          <span>{{ printTimestamp }}</span>
        </div>

      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRickshawStore } from '@/stores/rickshaws'
import { useToast } from '@/composables/useToast'
import { formatCurrency, formatDate } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download, Loader2 } from 'lucide-vue-next'

import {
  listAllRemittancesInDateRange,
  listRemittancesByRickshawAndDateRange,
} from '../../generated/dataconnect'

// ─────────────────────────────────────────────────────────────────────────────

const rickshawsStore = useRickshawStore()
const toast = useToast()

// ── Default date range: current calendar month ────────────────────────────────
const now = new Date()
const defaultStartDate = new Date(now.getFullYear(), now.getMonth(), 1)
  .toISOString().split('T')[0]
const defaultEndDate = now.toISOString().split('T')[0]

const filters = ref({
  plateNumber: '',   // '' = all fleet; 'KCB 123A' etc = single rickshaw
  startDate:   defaultStartDate,
  endDate:     defaultEndDate,
})

// ── State ─────────────────────────────────────────────────────────────────────
const loading    = ref(false)
const fetchError = ref('')

const rawYieldData = ref([])

const printTimestamp = computed(() =>
  new Date().toLocaleString('en-KE', { dateStyle: 'medium', timeStyle: 'short' })
)

// ── Data fetching ─────────────────────────────────────────────────────────────
async function fetchYieldData() {
  // Guard: both dates must be set before we hit the network
  if (!filters.value.startDate || !filters.value.endDate) return

  loading.value    = true
  fetchError.value = ''

  try {
    const start       = filters.value.startDate   // 'YYYY-MM-DD'
    const end         = filters.value.endDate
    const plateFilter = filters.value.plateNumber // '' means all fleet

    let remittances = []

    if (plateFilter) {
      // Single-rickshaw path ── plate-scoped query
      const result = await listRemittancesByRickshawAndDateRange({
        plateNumber: plateFilter,
        startDate:   start,
        endDate:     end,
      })
      // Records from this query have no rickshaw sub-object — inject the plate
      remittances = (result?.data?.remittances ?? []).map(r => ({
        ...r,
        rickshawPlateNumber: plateFilter,
      }))
    } else {
      // Full-fleet path
      const result = await listAllRemittancesInDateRange({
        startDate: start,
        endDate:   end,
      })
      // Records carry rickshaw.plateNumber from the joined field
      remittances = (result?.data?.remittances ?? []).map(r => ({
        ...r,
        rickshawPlateNumber: r.rickshaw?.plateNumber ?? '',
      }))
    }

    // ── Aggregate per plate ───────────────────────────────────────────────────
    // { [plateNumber]: { expected: number, collected: number } }
    const aggregates = {}

    for (const rem of remittances) {
      const plate = rem.rickshawPlateNumber
      if (!plate) continue
      if (!aggregates[plate]) aggregates[plate] = { expected: 0, collected: 0 }
      aggregates[plate].expected  += rem.expectedAmount ?? 0
      aggregates[plate].collected += rem.amountPaid     ?? 0
    }

    // ── Build display rows ────────────────────────────────────────────────────
    const scopedPlates = plateFilter
      ? [plateFilter]
      : Object.keys(aggregates)

    rawYieldData.value = scopedPlates
      .map(plate => {
        const { expected = 0, collected = 0 } = aggregates[plate] ?? {}
        const yieldRate = expected > 0
          ? Math.round((collected / expected) * 100)
          : 0
        return {
          plateNumber:     plate,
          targetBaseline:  expected,
          actualCollected: collected,
          yieldRate,
        }
      })
      .sort((a, b) => a.plateNumber.localeCompare(b.plateNumber))

  } catch (err) {
    console.error('[RevenueYield] fetch error:', err)
    fetchError.value =
      `Failed to load yield data: ${err?.message ?? 'Unknown error'}. ` +
      `Check your Firebase Data Connect connection.`
  } finally {
    loading.value = false
  }
}

// ── Derived ───────────────────────────────────────────────────────────────────
const filteredYieldData = computed(() => rawYieldData.value)

const summaryMetrics = computed(() => {
  let expected = 0
  let actual   = 0
  for (const row of filteredYieldData.value) {
    expected += row.targetBaseline
    actual   += row.actualCollected
  }
  return {
    expected,
    actual,
    deficit:    expected - actual,
    efficiency: expected > 0 ? Math.round((actual / expected) * 100) : 0,
  }
})

// ── Re-fetch on any filter change ────────────────────────────────────────────
// immediate: true so changing the plate dropdown fires a fresh fetch right away
watch(
  () => [filters.value.startDate, filters.value.endDate, filters.value.plateNumber],
  () => fetchYieldData(),
  { immediate: true }
)

onMounted(async () => {
  // Pre-load the rickshaw list for the dropdown if the store is empty
  if (!rickshawsStore.rickshaws?.length) {
    await rickshawsStore.fetchRickshaws?.()
  }
  // fetchYieldData is already called by the immediate watcher above,
  // so no second call needed here.
})

// ── Actions ───────────────────────────────────────────────────────────────────
function handlePrint() {
  printReportSection('revenue-yield-report-print', 'TukTrack-Revenue-Yield')
  toast.info('Forwarding report to browser print engine.')
}

function handleExport() {
  const headers = [
    'Vehicle Plate',
    'Target Baseline (KES)',
    'Actual Collected (KES)',
    'Deficit (KES)',
    'Yield Rate (%)',
  ]
  const keys = ['plateNumber', 'targetBaseline', 'actualCollected', 'deficit', 'yieldRate']

  const rows = filteredYieldData.value.map(row => ({
    ...row,
    deficit: row.targetBaseline - row.actualCollected,
  }))

  try {
    downloadCSV(rows, headers, keys, 'Fleet_Revenue_Yield_Metrics')
    toast.success('Yield data exported to CSV.')
  } catch {
    toast.error('Could not export data.')
  }
}
</script>

<style scoped>
/* ── Print utilities ─────────────────────────────────────────────────────────*/
@media screen {
  .print-only { display: none !important; }
}

@media print {
  .no-print { display: none !important; }

  /* Force white background for print */
  #revenue-yield-report-print,
  #revenue-yield-report-print * {
    background: #fff !important;
    color: #111 !important;
    border-color: #ccc !important;
  }

  /* Override teal / emerald / rose for print readability */
  .text-teal-400, .text-emerald-400 { color: #059669 !important; }
  .text-rose-400                    { color: #dc2626 !important; }
  .text-amber-400                   { color: #d97706 !important; }
}

/* ── Letterhead layout ───────────────────────────────────────────────────────*/
.print-letterhead {
  padding: 20px 28px 0;
  font-family: Arial, sans-serif;
}

.letterhead-logo-block {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.letterhead-brand {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.letterhead-app-name {
  font-family: 'Bebas Neue', Arial, sans-serif;
  font-size: 26px;
  letter-spacing: 0.06em;
  color: #0f1117;
}

.letterhead-tagline {
  font-size: 11px;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.letterhead-meta {
  font-size: 11px;
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 8px;
}

.letterhead-company {
  font-weight: 700;
  font-size: 12px;
  color: #374151;
}

.letterhead-generated {
  font-style: italic;
  margin-top: 2px;
}

.letterhead-divider {
  border-top: 2px solid #00c8a0;
  margin: 8px 0;
}

.letterhead-report-meta {
  font-size: 11px;
  color: #374151;
  line-height: 1.7;
  margin-bottom: 12px;
}

.letterhead-report-meta strong {
  color: #111827;
}

/* ── Print footer ────────────────────────────────────────────────────────────*/
.print-footer {
  display: flex;
  justify-content: space-between;
  padding: 10px 28px;
  font-size: 10px;
  color: #9ca3af;
  border-top: 1px solid #e5e7eb;
  margin-top: 12px;
}
</style>