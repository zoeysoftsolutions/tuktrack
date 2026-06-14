<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h2 class="text-xl font-bold text-white tracking-tight">Operator & Driver Directory</h2>
        <p class="text-sm text-gray-400">Manage registered fleet drivers, check licensing validity, and monitor active shift assignments.</p>
      </div>
      
      <button 
        @click="openAddModal"
        class="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-colors self-start sm:self-auto shadow-sm"
      >
        <Plus class="w-4 h-4" />
        <span>Onboard Operator</span>
      </button>
    </div>

    <div class="bg-gray-900 border border-gray-800 p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center">
      <div class="relative w-full md:flex-1">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
        <input 
          type="text" 
          v-model="searchQuery" 
          placeholder="Search by name, phone number, or National ID..." 
          class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        />
      </div>
      
      <div class="flex items-center gap-3 w-full md:w-auto">
        <select 
          v-model="statusFilter" 
          class="w-full md:w-44 bg-gray-950 border border-gray-800 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500"
        >
          <option value="">All Statuses</option>
          <option value="Active">Active Duty</option>
          <option value="Suspended">Suspended</option>
          <option value="Off-Duty">Off-Duty</option>
        </select>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
      <div v-if="operatorsStore.loading" class="p-12 text-center text-gray-500 space-y-3">
        <Loader2 class="w-8 h-8 animate-spin text-teal-500 mx-auto" />
        <p class="text-sm font-mono">Loading operator profiles from PostgreSQL...</p>
      </div>

      <div v-else-if="filteredOperators.length === 0" class="p-12 text-center text-gray-500">
        <p class="text-sm">No matching operator or driver files found in the system registry.</p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-gray-400 font-medium">
              <th class="px-6 py-3.5">Operator</th>
              <th class="px-6 py-3.5">National ID / DL Class</th>
              <th class="px-6 py-3.5">Assigned Vehicle</th>
              <th class="px-6 py-3.5 text-center">Verification</th>
              <th class="px-6 py-3.5 text-center">Status</th>
              <th class="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr 
              v-for="operator in filteredOperators" 
              :key="operator.id" 
              class="hover:bg-gray-900/40 transition-colors"
            >
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-teal-400 font-bold border border-gray-700">
                    {{ getInitials(operator.name) }}
                  </div>
                  <div class="flex flex-col">
                    <span class="font-medium text-gray-200">{{ operator.name }}</span>
                    <span class="text-xs text-gray-500 font-mono">{{ operator.phone }}</span>
                  </div>
                </div>
              </td>
              
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-col">
                  <span class="font-mono text-gray-300">{{ operator.nationalId }}</span>
                  <span class="text-xs text-gray-500">DL: Class G (Three-Wheelers)</span>
                </div>
              </td>
              
              <td class="px-6 py-4 whitespace-nowrap font-mono text-xs tracking-wider text-teal-400">
                {{ operator.assignedVehiclePlate || '— Unassigned Pool' }}
              </td>

              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span 
                  :class="[
                    'text-xs font-semibold px-2 py-0.5 rounded border inline-flex items-center gap-1.5',
                    operator.verified ? 'bg-teal-500/10 text-teal-400 border-teal-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                  ]"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :class="operator.verified ? 'bg-teal-400' : 'bg-rose-400'"></span>
                  {{ operator.verified ? 'Verified Vetting' : 'Pending Docs' }}
                </span>
              </td>

              <td class="px-6 py-4 whitespace-nowrap text-center">
                <span 
                  :class="[
                    'text-xs px-2.5 py-1 rounded-full font-medium inline-block',
                    operator.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                    operator.status === 'Off-Duty' ? 'bg-gray-800 text-gray-400 border border-gray-700' :
                    'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                  ]"
                >
                  {{ operator.status }}
                </span>
              </td>

              <td class="px-6 py-4 whitespace-nowrap text-right text-gray-400">
                <div class="flex items-center justify-end gap-3">
                  <button 
                    @click="editOperator(operator)"
                    class="p-1 hover:text-teal-400 transition-colors" 
                    title="Modify Driver Profile"
                  >
                    <Edit class="w-4 h-4" />
                  </button>
                  <button 
                    @click="deleteOperator(operator.id)"
                    class="p-1 hover:text-rose-400 transition-colors" 
                    title="Revoke Access Credentials"
                  >
                    <UserX class="w-4 h-4" />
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
import { useOperatorStore } from '@/stores/operators'
import { useToast } from '@/composables/useToast'
import { Plus, Search, Loader2, Edit, UserX } from 'lucide-vue-next'

const operatorsStore = useOperatorStore()
const toast = useToast()

const searchQuery = ref('')
const statusFilter = ref('')

// Compute multi-field filtration layer over Pinia operator collection
const filteredOperators = computed(() => {
  return operatorsStore.operators.filter(op => {
    const matchesSearch = !searchQuery.value ||
      op.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      op.phone.includes(searchQuery.value) ||
      op.nationalId.includes(searchQuery.value)
      
    const matchesStatus = !statusFilter.value || op.status === statusFilter.value
    
    return matchesSearch && matchesStatus
  })
})

function getInitials(name) {
  if (!name) return '??'
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
}

function openAddModal() {
  toast.info('Onboarding onboarding portal pipeline initialization context.')
}

function editOperator(operator) {
  toast.info(`Opening vetting credentials profile dashboard for ${operator.name}`)
}

async function deleteOperator(id) {
  if (confirm('Are you sure you want to suspend and detach this operator profile indefinitely?')) {
    try {
      await operatorsStore.removeOperator(id)
      toast.success('Driver record removed from operational indexing profiles.')
    } catch (err) {
      toast.error('Failed to update operator state index.')
    }
  }
}
</script>