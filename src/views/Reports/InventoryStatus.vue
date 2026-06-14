<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 no-print">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Spare Parts & Inventory Status</h2>
        <p class="text-sm text-gray-400">Monitor component stock levels, track reorder thresholds, and manage workshop asset depletion vectors.</p>
      </div>
      
      <div class="flex items-center gap-3">
        <button 
          @click="handlePrint" 
          class="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gray-900 border border-gray-800 rounded-lg hover:bg-gray-800 text-gray-200 transition-colors"
        >
          <Printer class="w-4 h-4" />
          <span>Print Inventory</span>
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

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl no-print grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Stock Alert Filter</label>
        <select 
          v-model="filters.stockStatus" 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Stock Thresholds</option>
          <option value="Low Stock">Low Stock Alerts</option>
          <option value="Out of Stock">Out of Stock</option>
          <option value="In Stock">Healthy Stock Levels</option>
        </select>
      </div>

      <div class="sm:col-span-2">
        <label class="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Component Search</label>
        <input 
          type="text" 
          v-model="filters.searchQuery" 
          placeholder="Search by part name, SKU code, or category standard..."
          class="w-full bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500"
        />
      </div>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Inventory Valuation</p>
        <p class="text-2xl font-bold font-mono text-teal-400 mt-1">{{ formatCurrency(summaryMetrics.totalValuation) }}</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Critical Alerts</p>
        <p class="text-2xl font-bold font-mono text-rose-400 mt-1">{{ summaryMetrics.criticalAlertsCount }} SKUs</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Stocked Units</p>
        <p class="text-2xl font-bold font-mono text-white mt-1">{{ summaryMetrics.totalQuantity }} Units</p>
      </div>
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider">Tracked Product Lines</p>
        <p class="text-2xl font-bold font-mono text-amber-400 mt-1">{{ summaryMetrics.productLinesCount }} Lines</p>
      </div>
    </div>

    <div id="inventory-status-report-print" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="px-5 py-4 border-b border-gray-800 flex justify-between items-center bg-gray-900">
        <div>
          <h3 class="text-base font-semibold text-white">Itemized Spare Parts & Workshop Assets</h3>
          <p class="text-xs text-gray-500 mt-0.5">Real-time stock balance data compiled from relational material logs.</p>
        </div>
        <span class="text-xs font-mono text-teal-400 bg-gray-950 border border-gray-800 px-2.5 py-1 rounded">
          Stock Reconciled
        </span>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-5 py-3 font-mono">SKU / Item Code</th>
              <th class="px-5 py-3">Part Name Description</th>
              <th class="px-5 py-3">Log Category</th>
              <th class="px-5 py-3 text-center">Available Stock</th>
              <th class="px-5 py-3 text-center font-mono">Reorder Baseline</th>
              <th class="px-5 py-3 text-right">Unit Value</th>
              <th class="px-5 py-3 text-right">Total Balance Value</th>
              <th class="px-5 py-3 text-center">Status Flag</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-if="filteredInventory.length === 0">
              <td colspan="8" class="text-center py-8 text-gray-500">
                No inventory components or mechanical parts match your parameters.
              </td>
            </tr>
            <tr 
              v-for="item in filteredInventory" 
              :key="item.sku" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-5 py-3.5 font-mono text-xs text-gray-400">
                {{ item.sku }}
              </td>
              <td class="px-5 py-3.5 text-white font-medium">
                {{ item.name }}
              </td>
              <td class="px-5 py-3.5 text-gray-400 text-xs">
                {{ item.category }}
              </td>
              <td class="px-5 py-3.5 text-center font-mono font-semibold text-gray-200">
                {{ item.quantity }}
              </td>
              <td class="px-5 py-3.5 text-center font-mono text-xs text-gray-500">
                {{ item.reorderPoint }} units
              </td>
              <td class="px-5 py-3.5 text-right font-mono text-gray-400">
                {{ formatCurrency(item.unitCost) }}
              </td>
              <td class="px-5 py-3.5 text-right font-mono font-bold text-gray-200">
                {{ formatCurrency(item.quantity * item.unitCost) }}
              </td>
              <td class="px-5 py-3.5 text-center whitespace-nowrap">
                <span 
                  :class="[
                    'text-xs px-2 py-0.5 rounded border font-semibold',
                    item.status === 'Out of Stock' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                    item.status === 'Low Stock' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                    'bg-teal-500/10 text-teal-400 border-teal-500/20'
                  ]"
                >
                  {{ item.status }}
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
import { formatCurrency } from '@/utils/format'
import { downloadCSV } from '@/utils/download'
import { printReportSection } from '@/utils/print'
import { Printer, Download } from 'lucide-vue-next'

const toast = useToast()

const filters = ref({
  stockStatus: '',
  searchQuery: ''
})

// Mock material resource master data mapping
const mockInventoryData = ref([
  { sku: 'PART-BRK-001', name: 'Heavy Duty Rear Brake Shoes', category: 'Braking System', quantity: 14, reorderPoint: 5, unitCost: 1900, status: 'In Stock' },
  { sku: 'PART-PST-042', name: 'Premium Piston Rings Set (Oversize)', category: 'Engine Component', quantity: 2, reorderPoint: 4, unitCost: 3500, status: 'Low Stock' },
  { sku: 'CONS-OIL-4T', name: 'Genuine 4T Premium Engine Lubricant', category: 'Consumables', quantity: 45, reorderPoint: 15, unitCost: 850, status: 'In Stock' },
  { sku: 'PART-STC-099', name: 'Copper Stator Coil Assembly 12V', category: 'Electrical System', quantity: 0, reorderPoint: 2, unitCost: 2800, status: 'Out of Stock' },
  { sku: 'PART-FLR-221', name: 'High-Velocity Fuel Filters', category: 'Fuel System', quantity: 3, reorderPoint: 6, unitCost: 450, status: 'Low Stock' }
])

const filteredInventory = computed(() => {
  return mockInventoryData.value.filter(item => {
    // Dropdown Status Filter
    if (filters.value.stockStatus && item.status !== filters.value.stockStatus) return false

    // Text Search Filter
    if (filters.value.searchQuery) {
      const query = filters.value.searchQuery.toLowerCase()
      const matchesName = item.name.toLowerCase().includes(query)
      const matchesSku = item.sku.toLowerCase().includes(query)
      const matchesCategory = item.category.toLowerCase().includes(query)
      if (!matchesName && !matchesSku && !matchesCategory) return false
    }

    return true
  })
})

const summaryMetrics = computed(() => {
  let totalValuation = 0
  let criticalAlertsCount = 0
  let totalQuantity = 0
  const productLinesCount = filteredInventory.value.length

  filteredInventory.value.forEach(item => {
    totalValuation += item.quantity * item.unitCost
    totalQuantity += item.quantity
    if (item.status === 'Low Stock' || item.status === 'Out of Stock') {
      criticalAlertsCount++
    }
  })

  return { totalValuation, criticalAlertsCount, totalQuantity, productLinesCount }
})

function handlePrint() {
  printReportSection('inventory-status-report-print', 'TukTrack-Inventory-Status')
  toast.info('Forwarding warehouse stock levels matrix to active browser printer parser.')
}

function handleExport() {
  const headers = ['Item SKU Code', 'Part Description Name', 'Log Category', 'Current Quantity', 'Reorder Point Value', 'Unit Cost Amount', 'Status Flag Threshold']
  const keys = ['sku', 'name', 'category', 'quantity', 'reorderPoint', 'unitCost', 'status']
  
  try {
    downloadCSV(filteredInventory.value, headers, keys, 'Fleet_Warehouse_Inventory_Status_Extract')
    toast.success('Material tracking data layer successfully serialized to CSV output file.')
  } catch (err) {
    toast.error('Could not cleanly route component schemas to sheet conversion matrix.')
  }
}
</script>