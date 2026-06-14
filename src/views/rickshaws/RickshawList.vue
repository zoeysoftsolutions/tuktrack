<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Fleet Asset Registry</h2>
        <p class="text-sm text-gray-400">Manage three-wheeler rickshaw deployments, configuration profiles, and operational availability states.</p>
      </div>
      
      <button 
        @click="openAddModal"
        class="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors self-start sm:self-auto shadow-sm"
      >
        <Plus class="w-4 h-4" />
        <span>Register Rickshaw</span>
      </button>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-gray-500 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider">Total Fleet</span>
          <CarFront class="w-4 h-4 text-gray-400" />
        </div>
        <p class="text-2xl font-bold font-mono text-white">{{ stats.total }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-emerald-500/80 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Active Transit</span>
          <CheckCircle2 class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-emerald-400">{{ stats.active }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-amber-500/80 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">In Garage</span>
          <Wrench class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-amber-400">{{ stats.maintenance }}</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl">
        <div class="flex items-center justify-between text-rose-500/80 mb-1">
          <span class="text-xs font-semibold uppercase tracking-wider text-gray-500">Unassigned Idle</span>
          <AlertTriangle class="w-4 h-4" />
        </div>
        <p class="text-2xl font-bold font-mono text-rose-400">{{ stats.idle }}</p>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center">
      <div class="relative w-full md:flex-1">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Search by plate number, model, or engine stamp..." 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
      
      <div class="flex items-center gap-3 w-full md:w-auto">
        <select 
          v-model="statusFilter" 
          class="w-full md:w-44 bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Idle">Idle</option>
        </select>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div v-if="rickshawsStore.loading" class="p-12 text-center text-gray-500 space-y-3">
        <Loader2 class="w-8 h-8 animate-spin text-teal-500 mx-auto" />
        <p class="text-sm font-mono">Fetching fleet assets from PostgreSQL...</p>
      </div>

      <div v-else-if="filteredRickshaws.length === 0" class="p-12 text-center text-gray-500">
        <p class="text-sm">No matching rickshaw assets found in database repository logs.</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-6 py-3.5">Registration Plate</th>
              <th class="px-6 py-3.5">Asset Model</th>
              <th class="px-6 py-3.5">Chassis / Engine Number</th>
              <th class="px-6 py-3.5 text-right">Daily Revenue Target</th>
              <th class="px-6 py-3.5 text-center">Status</th>
              <th class="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr 
              v-for="rickshaw in filteredRickshaws" 
              :key="rickshaw.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap font-mono text-teal-400 tracking-wider font-semibold">
                {{ rickshaw.plateNumber }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-gray-200 font-medium">
                {{ rickshaw.model || 'Standard Rickshaw' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap font-mono text-xs text-gray-400">
                {{ rickshaw.chassisNumber || '—' }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right font-mono text-gray-300">
                {{ formatCurrency(rickshaw.dailyTarget) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span 
                  :class="[
                    'text-xs px-2.5 py-1 rounded-full font-medium inline-block',
                    rickshaw.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    rickshaw.status === 'Maintenance' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  ]"
                >
                  {{ rickshaw.status }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-gray-400">
                <div class="flex items-center justify-end gap-3">
                  <button 
                    @click="editRickshaw(rickshaw)"
                    class="p-1 hover:text-teal-400 transition-colors" 
                    title="Edit Profiles"
                  >
                    <Edit class="w-4 h-4" />
                  </button>
                  <button 
                    @click="deleteRickshaw(rickshaw.id)"
                    class="p-1 hover:text-rose-400 transition-colors" 
                    title="Decommission"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </div>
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
import { useRickshawStore } from '@/stores/rickshaws'
import { useToast } from '@/composables/useToast'
import { formatCurrency } from '@/utils/format'
import { 
  Plus, CarFront, CheckCircle2, Wrench, 
  AlertTriangle, Search, Loader2, Edit, Trash2 
} from 'lucide-vue-next'

const rickshawsStore = useRickshawStore()
const toast = useToast()

const searchQuery = ref('')
const statusFilter = ref('')

// Compute filter matrices directly against the store state array
const filteredRickshaws = computed(() => {
  return rickshawsStore.rickshaws.filter(r => {
    const matchesSearch = !searchQuery.value || 
      r.plateNumber.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (r.model && r.model.toLowerCase().includes(searchQuery.value.toLowerCase())) ||
      (r.chassisNumber && r.chassisNumber.toLowerCase().includes(searchQuery.value.toLowerCase()))
      
    const matchesStatus = !statusFilter.value || r.status === statusFilter.value
    
    return matchesSearch && matchesStatus
  })
})

// Compute aggregated fleet state statistics
const stats = computed(() => {
  const items = rickshawsStore.rickshaws
  return {
    total: items.length,
    active: items.filter(r => r.status === 'Active').length,
    maintenance: items.filter(r => r.status === 'Maintenance').length,
    idle: items.filter(r => r.status === 'Idle').length
  }
})

function openAddModal() {
  toast.info('Registration drawer or asset deployment framework context trigger.')
}

function editRickshaw(rickshaw) {
  toast.info(`Opening configuration profile matrix for ${rickshaw.plateNumber}`)
}

async function deleteRickshaw(id) {
  if (confirm('Are you sure you want to decommission this vehicle asset completely?')) {
    try {
      // Assuming store implementation handles target mutation via Firebase Data Connect
      await rickshawsStore.removeRickshaw(id)
      toast.success('Asset removed from fleet directory system files.')
    } catch (err) {
      toast.error('Could not complete decommissioning sequence pipeline.')
    }
  }
}
</script>