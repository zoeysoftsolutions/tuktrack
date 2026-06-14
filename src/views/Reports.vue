<template>
  <div class="min-h-screen bg-gray-950 text-gray-200 p-6 md:p-8">
    <header class="mb-8 border-b border-gray-800 pb-6">
      <h1 class="text-3xl font-bold text-white tracking-tight">Reports & Analytics</h1>
      <p class="text-gray-400 mt-2">
        Monitor fleet performance, financial health, and compliance across operations.
      </p>
    </header>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <section 
        v-for="(category, index) in reportCategories" 
        :key="index"
        class="bg-gray-900 border border-gray-800 rounded-xl p-5 shadow-sm flex flex-col"
      >
        <div class="flex items-center gap-3 mb-4">
          <div :class="`p-2 rounded-lg bg-gray-800 ${category.iconColor}`">
            <component :is="category.icon" class="w-5 h-5" />
          </div>
          <h2 class="text-lg font-semibold text-white">{{ category.title }}</h2>
        </div>

        <ul class="space-y-2 flex-grow">
          <li v-for="report in category.reports" :key="report.id">
            <RouterLink 
              :to="`/reports/${report.id}`"
              class="group flex items-center justify-between p-3 rounded-lg hover:bg-gray-800 transition-colors duration-200 border border-transparent hover:border-gray-700"
            >
              <div>
                <h3 class="text-sm font-medium text-gray-200 group-hover:text-white">
                  {{ report.name }}
                </h3>
                <p class="text-xs text-gray-500 mt-0.5 line-clamp-1">
                  {{ report.description }}
                </p>
              </div>
              <ChevronRight class="w-4 h-4 text-gray-600 group-hover:text-gray-300 transition-colors" />
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
// Import the necessary icons from lucide-vue-next
import { 
  BarChart3, 
  Wrench, 
  ShieldCheck, 
  Users, 
  ChevronRight 
} from 'lucide-vue-next'

const reportCategories = ref([
  {
    title: 'Financial Performance',
    icon: BarChart3,
    iconColor: 'text-emerald-400',
    reports: [
      { id: 'revenue-yield', name: 'Revenue Yield vs. Expected', description: 'Compare actual Remittances against Expected Amounts based on Schedules.' },
      { id: 'profit-loss', name: 'Profit & Loss Statement', description: 'Overall profitability (Remittances minus Expenses and Service Costs).' },
      { id: 'expense-breakdown', name: 'Expense Breakdown', description: 'Categorized overview of fleet expenses and overheads.' },
      { id: 'waiver-impact', name: 'Waiver Impact Analysis', description: 'Financial loss attributed to Remittance Waivers and their reasons.' }
    ]
  },
  {
    title: 'Fleet Health & Operations',
    icon: Wrench,
    iconColor: 'text-blue-400',
    reports: [
      { id: 'asset-utilization', name: 'Asset Utilization', description: 'Track active assignments, idle days, and downtime.' },
      { id: 'service-history', name: 'Maintenance & Service History', description: 'Log of Service Records, costs, and mileage tracking per Rickshaw.' },
      { id: 'incident-analysis', name: 'Incident & Damage Report', description: 'Breakdown of incidents, resolution status, and incurred costs.' }
    ]
  },
  {
    title: 'Operator Analytics',
    icon: Users,
    iconColor: 'text-purple-400',
    reports: [
      { id: 'operator-performance', name: 'Operator Reliability', description: 'Compare operator assignment days against their successful remittance rates.' },
      { id: 'assignment-history', name: 'Assignment History', description: 'Historical log of which Operator drove which Rickshaw and when.' }
    ]
  },
  {
    title: 'Compliance & Risk',
    icon: ShieldCheck,
    iconColor: 'text-amber-400',
    reports: [
      { id: 'expiring-insurance', name: 'Insurance Expiry Tracker', description: 'Upcoming and overdue InsuranceCover renewals.' },
      { id: 'expiring-licenses', name: 'License Expiry Tracker', description: 'Operators with upcoming or expired driving licenses.' }
    ]
  }
])
</script>