<template>
  <div class="space-y-6">
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-gray-800 pb-5 no-print">
      <div>
        <h1 class="text-2xl font-bold text-white tracking-tight flex items-center gap-2.5">
          <BarChart3 class="w-6 h-6 text-teal-400" />
          <span>Fleet Analytics & Business Intelligence</span>
        </h1>
        <p class="text-sm text-gray-400 mt-1">
          Review financial performance ratios, match Daraja API logs, analyze operator compliance, and track asset lifecycle overhead.
        </p>
      </div>

      <div class="flex items-center gap-2 self-start md:self-auto bg-gray-900 border border-gray-800 px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 shadow-sm">
        <Calendar class="w-3.5 h-3.5 text-teal-500" />
        <span>System Ledger Sync Live</span>
      </div>
    </div>

    <div class="no-print overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
      <div class="flex border-b border-gray-800 space-x-1 min-w-max">
        <button
          v-for="tab in availableReports"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="[
            'flex items-center gap-2.5 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200',
            activeTab === tab.id
              ? 'border-teal-500 text-teal-400 bg-teal-500/5 font-semibold'
              : 'border-transparent text-gray-400 hover:text-gray-200 hover:border-gray-700'
          ]"
        >
          <component :is="tab.icon" class="w-4 h-4 opacity-80" />
          <span>{{ tab.name }}</span>
        </button>
      </div>
    </div>

    <div class="transition-opacity duration-200">
      <keep-alive>
        <component :is="currentReportComponent" />
      </keep-alive>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Import all structural sub-report view sheets compiled earlier
import RevenueVsExpense from './RevenueVsExpense.vue'
import OperatorPerformance from './OperatorPerformance.vue'
import MaintenanceLog from './MaintenanceLog.vue'
import MpesaReconciliation from './MpesaReconciliation.vue'
import AssetUtilization from './AssetUtilization.vue'
import DeficitBacklog from './DeficitBacklog.vue'

// Lucide icon components import
import { 
  BarChart3, LineChart, Users, Wrench, 
  Wallet, Gauge, ShieldAlert, Calendar 
} from 'lucide-vue-next'

// Keep track of the active selected tab state
const activeTab = ref('revenue-expense')

// Dictionary register mapping available metrics views
const availableReports = [
  { id: 'revenue-expense', name: 'Revenue vs Expenses', icon: LineChart, component: RevenueVsExpense },
  { id: 'operator-perf', name: 'Operator Performance', icon: Users, component: OperatorPerformance },
  { id: 'maintenance', name: 'Maintenance & Service', icon: Wrench, component: MaintenanceLog },
  { id: 'mpesa-matching', name: 'M-Pesa Reconciliation', icon: Wallet, component: MpesaReconciliation },
  { id: 'asset-util', name: 'Asset Utilization', icon: Gauge, component: AssetUtilization },
  { id: 'deficit-backlog', name: 'Deficit Backlog', icon: ShieldAlert, component: DeficitBacklog }
]

// Resolver computing the view to inject dynamically into the shell block
const currentReportComponent = computed(() => {
  const match = availableReports.find(report => report.id === activeTab.value)
  return match ? match.component : RevenueVsExpense
})
</script>

<style>
/* Global print adjustments across all injected tabular reporting layouts */
@media print {
  .no-print {
    display: none !important;
  }
  body {
    background-color: #ffffff !important;
    color: #000000 !important;
  }
  /* Remove layout paddings to leverage maximum sheet surface dimensions */
  main, .max-w-7xl, .p-4, .sm:p-6, .lg:p-8 {
    padding: 0 !important;
    margin: 0 !important;
    max-width: 100% !important;
  }
}

/* Hide scrollbars for the tab track selector block to preserve layout cleanliness */
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>