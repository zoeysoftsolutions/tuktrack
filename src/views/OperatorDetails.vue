<template>
  <div class="space-y-5 max-w-7xl mx-auto pb-12 p-3 sm:p-6 text-gray-200 antialiased font-sans">
    
    <div class="flex items-center gap-2 text-xs sm:text-sm text-gray-500 tracking-tight">
      <router-link to="/operators" class="hover:text-teal-400 transition-colors font-medium">Operator Directory</router-link>
      <span class="text-gray-700">/</span>
      <span class="text-gray-300 font-mono bg-gray-900 border border-gray-800 px-1.5 py-0.5 rounded text-[11px] sm:text-xs">
        {{ operator?.name || 'Loading...' }}
      </span>
    </div>

    <div v-if="loading" class="p-20 flex justify-center items-center flex-col gap-3 bg-gray-900 border border-gray-800 rounded-2xl">
      <Loader2 class="w-7 h-7 text-teal-500 animate-spin" />
      <span class="text-xs text-gray-400 font-medium tracking-wide">Retrieving operator dossier...</span>
    </div>

    <template v-else-if="operator">
      <div id="operator-profile-export" class="space-y-5">
        
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row gap-6 relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-40 h-40 bg-teal-500/5 rounded-full blur-3xl"></div>
          
          <div class="w-24 h-24 sm:w-32 sm:h-32 rounded-xl bg-gray-950 border-2 border-gray-800 flex items-center justify-center shrink-0 overflow-hidden shadow-xl">
            <img v-if="operator.avatarUrl" :src="operator.avatarUrl" alt="Avatar" class="w-full h-full object-cover" />
            <UserRound v-else class="w-12 h-12 text-teal-500/50" />
          </div>

          <div class="flex-1 flex flex-col justify-between z-10">
            <div>
              <div class="flex flex-wrap gap-3 items-center mb-1">
                <h1 class="text-2xl sm:text-3xl font-black tracking-tight text-white">{{ operator.name }}</h1>
                <span :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider border',
                  operator.isActive ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                ]">
                  {{ operator.isActive ? 'Active Duty' : 'Suspended' }}
                </span>
                <span v-if="isLicenseExpired" class="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-orange-500/10 text-orange-400 border border-orange-500/20">
                  License Expired
                </span>
              </div>
              <p class="text-sm text-gray-400 font-medium flex items-center gap-2">
                <Phone class="w-3.5 h-3.5" /> {{ operator.phoneNumber || 'Unlisted Contact' }}
              </p>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-6">
              <div>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">License Registry</span>
                <span class="text-sm font-mono font-medium text-gray-200">{{ operator.licenseNumber }}</span>
              </div>
              <div>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Expiry Date</span>
                <span class="text-sm font-mono font-medium text-gray-200" :class="{'text-orange-400': isLicenseExpired}">
                  {{ formatDisplayDate(operator.licenseExpiry) }}
                </span>
              </div>
              <div class="hidden sm:block">
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Total Assignments</span>
                <span class="text-sm font-mono font-medium text-teal-400">{{ assignmentHistory.length }}</span>
              </div>
            </div>
          </div>

          <div class="flex sm:flex-col gap-2 shrink-0 justify-start sm:justify-center z-10 border-t sm:border-t-0 sm:border-l border-gray-800/60 pt-4 sm:pt-0 sm:pl-6">
            <button @click="downloadProfile" class="w-full sm:w-auto flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-gray-700 hover:border-teal-500/50 text-gray-300 hover:text-teal-400 hover:bg-teal-950/30 rounded-lg transition" title="Export PDF Profile">
              <DownloadCloud class="w-4 h-4 shrink-0" /> <span class="sm:hidden lg:inline">Export Profile</span>
            </button>
            <button @click="toggleStatus" class="w-full sm:w-auto flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-gray-700 hover:border-gray-500 text-gray-300 hover:bg-gray-800 rounded-lg transition">
              <Power class="w-4 h-4 shrink-0" :class="operator.isActive ? 'text-red-400' : 'text-emerald-400'" />
              <span class="sm:hidden lg:inline">{{ operator.isActive ? 'Suspend' : 'Activate' }}</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          <div class="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between relative shadow-sm">
            <h3 class="text-xs font-bold text-teal-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <MapPin class="w-4 h-4" /> Current Deployment Focus
            </h3>

            <div v-if="activeAssignment" class="flex flex-col sm:flex-row items-center justify-between bg-gray-950/50 border border-gray-800 p-4 rounded-xl gap-4">
              <div class="flex items-center gap-4 w-full sm:w-auto">
                <div class="w-12 h-12 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-2xl shrink-0">🛺</div>
                <div>
                  <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Unit Registry</span>
                  <router-link :to="`/rickshaws/${activeAssignment.rickshawPlateNumber}`" class="text-lg font-black font-mono tracking-wider text-white hover:text-teal-400 transition">
                    {{ activeAssignment.rickshawPlateNumber }}
                  </router-link>
                  <p class="text-xs text-gray-400 mt-0.5">Assigned: {{ formatDisplayDate(activeAssignment.startDate) }}</p>
                </div>
              </div>
              <div class="flex gap-2 w-full sm:w-auto shrink-0">
                <button @click="endCurrentAssignment" class="flex-1 sm:flex-none px-3 py-2 bg-gray-900 hover:bg-red-950/40 border border-gray-800 hover:border-red-500/30 text-gray-300 hover:text-red-400 text-[11px] font-bold uppercase tracking-wider rounded-lg transition text-center">
                  Detach
                </button>
                <button @click="openReassignModal" class="flex-1 sm:flex-none px-3 py-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/20 text-teal-400 text-[11px] font-bold uppercase tracking-wider rounded-lg transition text-center">
                  Reassign Unit
                </button>
              </div>
            </div>
            
            <div v-else class="flex flex-col items-center justify-center bg-gray-950/30 border border-gray-800 border-dashed p-6 rounded-xl text-center">
              <UserMinus class="w-8 h-8 text-gray-600 mb-2" />
              <p class="text-sm font-medium text-gray-400">Operator is currently grounded.</p>
              <button @click="openReassignModal" class="mt-4 px-4 py-2 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-teal-400 text-xs font-bold uppercase tracking-wider rounded-lg transition">
                Assign to Vehicle
              </button>
            </div>
          </div>

          <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 flex flex-col shadow-sm">
            <h3 class="text-xs font-bold text-teal-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <FileBadge class="w-4 h-4" /> Certification File
            </h3>
            <div class="flex-1 flex flex-col items-center justify-center border border-gray-800 bg-gray-950 rounded-xl p-4 overflow-hidden relative group">
              <div v-if="operator.licenseDocumentUrl" class="w-full h-full relative">
                <img v-if="operator.licenseDocumentUrl.match(/\.(jpeg|jpg|gif|png)$/) != null" :src="operator.licenseDocumentUrl" class="w-full h-full object-cover rounded opacity-70 group-hover:opacity-100 transition" />
                <div v-else class="w-full h-full flex flex-col items-center justify-center gap-2 text-gray-500 group-hover:text-teal-400 transition">
                  <FileText class="w-10 h-10" />
                  <span class="text-xs font-bold">Scanned Document</span>
                </div>
                <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center backdrop-blur-sm">
                  <a :href="operator.licenseDocumentUrl" target="_blank" class="px-3 py-1.5 bg-teal-500 text-gray-900 text-xs font-bold rounded shadow-lg">View Full</a>
                </div>
              </div>
              <div v-else class="text-center">
                <FileX class="w-8 h-8 text-gray-700 mx-auto mb-2" />
                <span class="text-[11px] font-bold text-gray-500 uppercase tracking-wider">No Scan Provided</span>
              </div>
            </div>
          </div>
        </div>

        <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-xs font-bold text-teal-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <History class="w-4 h-4" /> Deployment Footprint
          </h3>
          <div v-if="assignmentHistory.length" class="divide-y divide-gray-800 border border-gray-800 rounded-xl overflow-hidden bg-gray-950/20">
            <div v-for="h in assignmentHistory" :key="h.id" class="p-3.5 flex items-center justify-between">
              <div class="flex flex-col">
                <span class="text-gray-200 font-mono font-bold">{{ h.rickshawPlateNumber }}</span>
                <span class="text-[10px] text-gray-500 uppercase tracking-wider font-bold mt-0.5">Assigned Unit</span>
              </div>
              <div class="text-right flex flex-col">
                <span class="text-xs text-gray-400 font-mono">
                  {{ formatDisplayDate(h.startDate) }} &rarr; {{ h.endDate ? formatDisplayDate(h.endDate) : 'Present' }}
                </span>
                <span class="text-[10px] text-gray-600 font-bold uppercase tracking-wider mt-0.5">Timeline</span>
              </div>
            </div>
          </div>
          <p v-else class="text-xs text-gray-500 font-medium py-4 px-2 border border-dashed border-gray-800 rounded-xl text-center">
            No historical vehicle assignments tracked for this operator.
          </p>
        </div>

      </div>
    </template>

    <div v-if="showReassignModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-5 shadow-xl space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="text-sm font-bold uppercase tracking-wider text-teal-400">Assign Vehicle to Operator</h3>
          <button @click="closeReassignModal" class="text-gray-500 hover:text-gray-300"><X class="w-4 h-4" /></button>
        </div>
        
        <form @submit.prevent="submitReassignment" class="space-y-4">
          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Select Available Asset</label>
            <select 
              v-model="selectedRickshawPlate" 
              required
              class="w-full bg-gray-950 border border-gray-800 rounded-lg text-sm px-3 py-2 text-gray-200 font-mono focus:outline-none focus:border-teal-500"
            >
              <option value="" disabled>Choose a fleet unit...</option>
              <option v-for="unit in fleetAssets" :key="unit.plateNumber" :value="unit.plateNumber">
                {{ unit.plateNumber }} ({{ unit.status }})
              </option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Assignment Start Date</label>
            <input 
              type="date" 
              v-model="reassignStartDate" 
              required
              class="w-full bg-gray-950 border border-gray-800 rounded-lg text-sm px-3 py-2 text-gray-200 font-mono focus:outline-none focus:border-teal-500"
            />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeReassignModal" class="px-3 py-2 text-xs font-semibold text-gray-400 hover:text-white transition">Cancel</button>
            <button type="submit" :disabled="submittingAssignment" class="px-4 py-2 text-xs font-bold text-gray-900 bg-teal-500 hover:bg-teal-400 rounded-lg transition disabled:opacity-50">
              {{ submittingAssignment ? 'Processing...' : 'Confirm Deployment' }}
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { 
  Loader2, UserRound, Phone, MapPin, DownloadCloud, Power, 
  FileBadge, FileText, FileX, History, X, UserMinus
} from 'lucide-vue-next'
import { downloadPageAsPDF } from '../utils/fileUtil'

// Aligned with the exact GraphQL suite functions
import { 
  getOperatorById, 
  getAssignmentHistoryForOperator, 
  deactivateOperator,
  reactivateOperator,
  createAssignment, 
  endAssignment,
  listAllRickshaws
} from '../generated/dataconnect'

const route = useRoute()
const operatorId = computed(() => route.params.id)

const loading = ref(false)
const operator = ref(null)
const assignmentHistory = ref([])

const loadOperatorProfile = async () => {
  if (!operatorId.value) return
  loading.value = true
  try {
    const res = await getOperatorById({ id: operatorId.value })
    if (res.data?.operator) {
      operator.value = res.data.operator
    }
    const assignRes = await getAssignmentHistoryForOperator({ operatorId: operatorId.value })
    if (assignRes.data?.assignments) {
      // Sort so newest is first
      assignmentHistory.value = assignRes.data.assignments.sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    }
  } catch (err) {
    console.error('Failed fetching operator parameters:', err)
  } finally {
    loading.value = false
  }
}

watch(operatorId, loadOperatorProfile, { immediate: true })

/* ─── Computed Helpers ──────────────────────────────────────────────── */
const activeAssignment = computed(() => {
  return assignmentHistory.value.find(a => !a.endDate) || null
})

const isLicenseExpired = computed(() => {
  if (!operator.value?.licenseExpiry) return false
  const expiryDate = new Date(operator.value.licenseExpiry)
  const today = new Date()
  return expiryDate < today
})

/* ─── Action Handlers ───────────────────────────────────────────────── */
const toggleStatus = async () => {
  const targetStatus = !operator.value.isActive
  const action = targetStatus ? 'activate' : 'suspend'
  if (!confirm(`Are you sure you want to ${action} ${operator.value.name}?`)) return
  
  try {
    if (targetStatus) {
      await reactivateOperator({ id: operatorId.value })
    } else {
      await deactivateOperator({ id: operatorId.value })
    }
    operator.value.isActive = targetStatus
  } catch (err) {
    alert(`Could not ${action} operator.`)
    console.error(err)
  }
}

const endCurrentAssignment = async () => {
  if (!activeAssignment.value) return
  if (!confirm(`Unlink operator from unit ${activeAssignment.value.rickshaw.plateNumber}?`)) return
  
  try {
    const today = new Date().toISOString().split('T')[0]
    await endAssignment({ id: activeAssignment.value.id, endDate: today })
    await loadOperatorProfile()
  } catch (err) {
    alert('Failed detaching unit from operator.')
    console.error(err)
  }
}

const downloadProfile = () => {
  if (!operator.value) return
  const safeName = operator.value.name.replace(/\s+/g, '_')
  downloadPageAsPDF('#operator-profile-export', `Operator_Profile_${safeName}.pdf`)
}

/* ─── Reassign Modal Logic ──────────────────────────────────────────── */
const showReassignModal = ref(false)
const fleetAssets = ref([])
const selectedRickshawPlate = ref('')
const reassignStartDate = ref(new Date().toISOString().split('T')[0])
const submittingAssignment = ref(false)

const openReassignModal = async () => {
  showReassignModal.value = true
  try {
    const res = await listAllRickshaws()
    if (res.data?.rickshaws) {
      fleetAssets.value = res.data.rickshaws.filter(r => r.status !== 'DECOMMISSIONED')
    }
  } catch (err) {
    console.error('Error fetching fleet units:', err)
  }
}

const closeReassignModal = () => {
  showReassignModal.value = false
  selectedRickshawPlate.value = ''
}

const submitReassignment = async () => {
  if (!selectedRickshawPlate.value) return
  submittingAssignment.value = true
  
  try {
    if (activeAssignment.value) {
      await endAssignment({
        id: activeAssignment.value.id,
        endDate: reassignStartDate.value
      })
    }

    await createAssignment({
      operatorId: operatorId.value,
      rickshawPlateNumber: selectedRickshawPlate.value,
      startDate: reassignStartDate.value
    })

    alert('Vehicle reassignment completed.')
    closeReassignModal()
    await loadOperatorProfile()
  } catch (err) {
    console.error('Assignment linking error:', err)
    alert('Failed to route assignment update.')
  } finally {
    submittingAssignment.value = false
  }
}

/* ─── Display Utility ───────────────────────────────────────────────── */
const formatDisplayDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-KE', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
</script>