<template>
  <div class="space-y-5 max-w-7xl mx-auto pb-12 p-3 sm:p-6 text-gray-200 antialiased font-sans selection:bg-teal-500/20">
    
    <div class="flex items-center gap-2 text-xs sm:text-sm text-gray-500 tracking-tight">
      <router-link to="/rickshaws" class="hover:text-teal-400 transition-colors font-medium">Fleet Assets</router-link>
      <span class="text-gray-700">/</span>
      <span class="text-gray-300 font-mono bg-gray-900 border border-gray-800 px-1.5 py-0.5 rounded text-[11px] sm:text-xs">
        {{ plateNumber }}
      </span>
    </div>

    <div v-if="loading" class="p-20 flex justify-center items-center flex-col gap-3 bg-gray-900 border border-gray-800 rounded-2xl">
      <Loader2 class="w-7 h-7 text-teal-500 animate-spin" />
      <span class="text-xs text-gray-400 font-medium tracking-wide">Syncing vehicle telemetry parameters...</span>
    </div>

    <template v-else-if="rickshaw">
      
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div class="bg-gray-900/90 border border-gray-800 rounded-xl p-3.5 sm:p-4 relative overflow-hidden shadow-sm">
          <div class="absolute -right-4 -top-4 w-16 h-16 bg-teal-500/5 rounded-full blur-xl"></div>
          <p class="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Expected Revenue</p>
          <h3 class="text-lg sm:text-2xl font-bold text-gray-100 font-mono tracking-tight">
            {{ formatCurrency(stats.revenue) }}
          </h3>
        </div>

        <div class="bg-gray-900/90 border border-gray-800 rounded-xl p-3.5 sm:p-4 relative overflow-hidden shadow-sm">
          <div class="absolute -right-4 -top-4 w-16 h-16 bg-emerald-500/5 rounded-full blur-xl"></div>
          <p class="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Remitted</p>
          <h3 class="text-lg sm:text-2xl font-bold text-emerald-400 font-mono tracking-tight">
            {{ formatCurrency(stats.remittance) }}
          </h3>
        </div>

        <div class="bg-gray-900/90 border border-gray-800 rounded-xl p-3.5 sm:p-4 relative overflow-hidden shadow-sm">
          <div class="absolute -right-4 -top-4 w-16 h-16 bg-rose-500/5 rounded-full blur-xl"></div>
          <p class="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Deficit Shortage</p>
          <h3 class="text-lg sm:text-2xl font-bold font-mono tracking-tight" :class="stats.deficit > 0 ? 'text-rose-400' : 'text-gray-400'">
            {{ formatCurrency(stats.deficit) }}
          </h3>
        </div>

        <div class="bg-gray-900/90 border border-gray-800 rounded-xl p-3.5 sm:p-4 relative overflow-hidden shadow-sm">
          <div class="absolute -right-4 -top-4 w-16 h-16 bg-amber-500/5 rounded-full blur-xl"></div>
          <p class="text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Log Expenses</p>
          <h3 class="text-lg sm:text-2xl font-bold text-amber-500 font-mono tracking-tight">
            {{ formatCurrency(stats.expenses) }}
          </h3>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
        
        <div class="lg:col-span-3 bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col justify-center items-center relative overflow-hidden min-h-[160px] sm:min-h-[200px]">
          <div class="absolute -right-10 -top-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl"></div>
          <img 
            v-if="rickshaw.imageUrl" 
            :src="rickshaw.imageUrl" 
            alt="Asset snapshot" 
            class="w-full h-full max-h-[200px] object-cover rounded-lg border border-gray-800"
          />
          <div v-else class="text-center flex flex-col items-center justify-center p-4">
            <span class="text-5xl mb-2 filter drop-shadow-md">🛺</span>
            <span class="text-[11px] text-gray-500 font-bold uppercase tracking-wider">No Media Registered</span>
          </div>
        </div>

        <div class="lg:col-span-6 bg-gray-900 border border-gray-800 rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5 relative">
          <div>
            <div class="flex items-center gap-3">
              <h1 class="text-xl sm:text-2xl font-black font-mono tracking-wider text-white flex items-center gap-2">
                {{ rickshaw.plateNumber }}
                <button @click="openPlateModal" class="p-1 hover:bg-gray-800 rounded text-gray-500 hover:text-teal-400 transition" title="Modify Registration Plate">
                  <Edit2 class="w-3.5 h-3.5" />
                </button>
              </h1>
              <span :class="[
                'inline-flex items-center px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-bold uppercase tracking-wider border',
                rickshaw.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                rickshaw.status === 'UNDER_REPAIR' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                rickshaw.status === 'INACTIVE' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                'bg-red-500/10 text-red-400 border-red-500/20'
              ]">
                {{ rickshaw.status || 'ACTIVE' }}
              </span>
            </div>
            
            <p class="text-xs sm:text-sm text-gray-400 font-medium mt-1">
              {{ rickshaw.model || 'Generic Asset Specification' }} · <span class="capitalize text-gray-500">{{ rickshaw.color || 'Unspecified color' }}</span>
            </p>

            <div class="grid grid-cols-2 gap-4 mt-5 border-t border-gray-800/60 pt-4">
              <div>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Chassis Serial</span>
                <span class="text-xs sm:text-sm font-mono font-medium text-gray-300 tracking-tight">{{ rickshaw.chassisNumber || '—' }}</span>
              </div>
              <div>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Logbook Ref</span>
                <span class="text-xs sm:text-sm font-mono font-medium text-gray-300 tracking-tight">{{ rickshaw.logbookNumber || '—' }}</span>
              </div>
            </div>
          </div>

          <div class="p-3 bg-gray-950/40 border border-gray-800/80 rounded-xl flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400 text-sm shrink-0 font-bold font-mono">
                <UserRound v-if="activeDriverName === 'Unassigned'" class="w-4 h-4" />
                <span v-else>{{ activeDriverName.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="flex flex-col min-w-0">
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Assigned Operator</span>
                <span class="text-xs font-semibold text-gray-200 truncate">{{ activeDriverName }}</span>
              </div>
            </div>
            <button 
              @click="openAssignmentModal"
              class="px-2.5 py-1.5 bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-300 hover:text-teal-400 text-[11px] font-bold uppercase tracking-wider rounded-lg transition shrink-0 flex items-center gap-1.5"
            >
              <UserPlus class="w-3.5 h-3.5" />
              {{ activeAssignmentId ? 'Reassign' : 'Assign' }}
            </button>
          </div>
        </div>

        <div class="lg:col-span-3 bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col justify-between gap-3">
          <div class="space-y-2">
            <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-2">Operational Controls</span>
            
            <button 
              v-if="rickshaw.status !== 'ACTIVE'"
              @click="updateStatus('ACTIVE')"
              class="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-emerald-500/20 hover:border-emerald-500/50 text-emerald-400 hover:bg-emerald-950/30 rounded-lg transition"
            >
              <CheckCircle class="w-4 h-4 shrink-0" />
              Activate Unit
            </button>

            <button 
              v-if="rickshaw.status !== 'UNDER_REPAIR'"
              @click="updateStatus('UNDER_REPAIR')"
              class="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-amber-500/20 hover:border-amber-500/50 text-amber-400 hover:bg-amber-950/30 rounded-lg transition"
            >
              <Wrench class="w-4 h-4 shrink-0" />
              Route to Maintenance
            </button>

            <button 
              v-if="rickshaw.status !== 'INACTIVE'"
              @click="updateStatus('INACTIVE')"
              class="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-gray-700 hover:border-gray-500 text-gray-400 hover:bg-gray-800/40 rounded-lg transition"
            >
              <AlertOctagon class="w-4 h-4 shrink-0" />
              Deactivate Registry
            </button>

            <button 
              v-if="rickshaw.status !== 'DECOMMISSIONED'"
              @click="updateStatus('DECOMMISSIONED')"
              class="w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-bold border border-orange-500/20 hover:border-orange-500/50 text-orange-400 hover:bg-orange-950/30 rounded-lg transition"
            >
              <Ban class="w-4 h-4 shrink-0" />
              Decommission Asset
            </button>
          </div>

          <button 
            @click="deleteRegistry"
            class="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-xs border border-red-500/20 hover:border-red-500/50 text-red-400 hover:bg-red-950/40 rounded-lg transition group mt-4"
            title="Delete Asset Registry"
          >
            <Trash2 class="w-4 h-4 shrink-0 transition-transform group-hover:scale-105" />
            <span class="text-[11px] font-bold uppercase tracking-wide">Delete Registry</span>
          </button>
        </div>

      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col shadow-sm">
        <div class="flex border-b border-gray-800 bg-gray-950/40 px-2 overflow-x-auto scrollbar-none whitespace-nowrap">
          <button 
            v-for="tab in tabItems" 
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'flex items-center gap-2 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all duration-150 outline-none',
              activeTab === tab.id ? 'border-teal-500 text-teal-400 bg-teal-500/[0.02]' : 'border-transparent text-gray-400 hover:text-gray-200'
            ]"
          >
            <component :is="tab.icon" class="w-3.5 h-3.5" />
            {{ tab.shortName }}
          </button>
        </div>

        <div class="p-5 min-h-[180px]">
          <div v-if="activeTab === 'purchase'" class="space-y-4">
            <h4 class="text-xs font-bold text-teal-400 uppercase tracking-widest">Acquisition Summary</h4>
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <span class="text-[10px] text-gray-500 uppercase block font-bold tracking-wider">Vendor Link</span>
                <span class="text-gray-200 font-medium">{{ rickshaw.vendor || '—' }}</span>
              </div>
              <div>
                <span class="text-[10px] text-gray-500 uppercase block font-bold tracking-wider">Purchase Date</span>
                <span class="text-gray-200 font-medium">{{ formatDisplayDate(rickshaw.purchaseDate) }}</span>
              </div>
              <div>
                <span class="text-[10px] text-gray-500 uppercase block font-bold tracking-wider">Asset Valuation</span>
                <span class="text-gray-200 font-medium font-mono">{{ formatCurrency(rickshaw.purchasePrice) }}</span>
              </div>
            </div>
            
            <div class="pt-4 border-t border-gray-800/40" v-if="rickshaw.purchaseDocumentUrl">
              <a :href="rickshaw.purchaseDocumentUrl" target="_blank" class="inline-flex items-center gap-2 text-xs font-bold text-teal-400 hover:text-teal-300 transition">
                <FileText class="w-4 h-4" /> View Purchase Document
              </a>
            </div>
          </div>

          <div v-if="activeTab === 'insurance'" class="space-y-4">
            <h4 class="text-xs font-bold text-teal-400 uppercase tracking-widest">Digital Certifications</h4>
            <div v-if="rickshaw.insuranceDocumentUrl" class="inline-flex items-center gap-3 p-3 bg-gray-950 rounded-xl border border-gray-800">
              <ShieldCheck class="w-5 h-5 text-teal-500/60 shrink-0" />
              <div class="flex flex-col min-w-0">
                <span class="text-xs font-medium text-gray-300 truncate">Insurance_Certificate.pdf</span>
                <a :href="rickshaw.insuranceDocumentUrl" target="_blank" class="text-[11px] text-teal-400 hover:underline">Download Scanned Cover File</a>
              </div>
            </div>
            <p v-else class="text-xs text-gray-500 font-medium">No external insurance attachment associated with this record entry.</p>
          </div>

          <div v-if="activeTab === 'history'" class="space-y-3">
            <h4 class="text-xs font-bold text-teal-400 uppercase tracking-widest mb-2">Assignment Footprint Ledger</h4>
            <div v-if="assignmentHistory.length" class="divide-y divide-gray-800 border border-gray-800 rounded-xl overflow-hidden bg-gray-950/20">
              <div v-for="h in assignmentHistory" :key="h.id" class="p-3 flex items-center justify-between text-xs font-mono">
                <span class="text-gray-200 font-sans font-semibold">{{ h.operator?.name }}</span>
                <span class="text-gray-500">
                  {{ formatDisplayDate(h.startDate) }} &rarr; {{ h.endDate ? formatDisplayDate(h.endDate) : 'Present (Active)' }}
                </span>
              </div>
            </div>
            <p v-else class="text-xs text-gray-500 font-medium">No previous assignment tracking history linked to this vehicle registry.</p>
          </div>
        </div>
      </div>

    </template>
    
    <div v-else class="p-12 text-center border border-gray-800 rounded-xl bg-gray-900 flex flex-col items-center max-w-sm mx-auto shadow-xl">
      <span class="text-3xl mb-3">⚠️</span>
      <h3 class="text-gray-300 font-bold tracking-tight">Registry Search Complete</h3>
      <p class="text-xs text-gray-500 mt-2 mb-6 leading-relaxed">
        The vehicle registration code <span class="font-mono text-gray-400 font-bold bg-black px-1 py-0.5 rounded">{{ plateNumber }}</span> was not located.
      </p>
      <router-link to="/rickshaws" class="w-full text-center px-4 py-2 bg-gray-800 hover:bg-gray-700 text-xs font-bold text-gray-200 border border-gray-700 rounded-lg transition shadow-sm">
        Return to Fleet Registry
      </router-link>
    </div>

    <div v-if="showAssignmentModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-md p-5 shadow-xl space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="text-sm font-bold uppercase tracking-wider text-teal-400">Assign Active Operator</h3>
          <button @click="closeAssignmentModal" class="text-gray-500 hover:text-gray-300"><X class="w-4 h-4" /></button>
        </div>
        
        <form @submit.prevent="submitAssignment" class="space-y-4">
          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Select Driver/Operator</label>
            <select 
              v-model="selectedOperatorId" 
              required
              class="w-full bg-gray-950 border border-gray-800 rounded-lg text-sm px-3 py-2 text-gray-200 focus:outline-none focus:border-teal-500"
            >
              <option value="" disabled>Choose an active operator...</option>
              <option v-for="op in activeOperators" :key="op.id" :value="op.id">
                {{ op.name }} ({{ op.phoneNumber || 'No Phone' }})
              </option>
            </select>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Assignment Start Date</label>
            <input 
              type="date" 
              v-model="assignmentStartDate" 
              required
              class="w-full bg-gray-950 border border-gray-800 rounded-lg text-sm px-3 py-2 text-gray-200 font-mono focus:outline-none focus:border-teal-500"
            />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closeAssignmentModal" class="px-3 py-2 text-xs font-semibold text-gray-400 hover:text-white transition">Cancel</button>
            <button type="submit" :disabled="submittingAssignment" class="px-4 py-2 text-xs font-bold text-gray-900 bg-teal-500 hover:bg-teal-400 rounded-lg transition disabled:opacity-50">
              {{ submittingAssignment ? 'Assigning...' : 'Confirm Assignment' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <div v-if="showPlateModal" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-sm p-5 shadow-xl space-y-4">
        <div class="flex justify-between items-center">
          <h3 class="text-sm font-bold uppercase tracking-wider text-teal-400">Modify Plate Registry</h3>
          <button @click="closePlateModal" class="text-gray-500 hover:text-gray-300"><X class="w-4 h-4" /></button>
        </div>
        
        <form @submit.prevent="submitPlateChange" class="space-y-4">
          <div class="space-y-1.5">
            <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">New Identification Plate</label>
            <input 
              type="text" 
              v-model="newPlateNumber" 
              required
              placeholder="e.g., KTWA 123X"
              class="w-full bg-gray-950 border border-gray-800 rounded-lg text-sm px-3 py-2 font-mono uppercase text-gray-100 focus:outline-none focus:border-teal-500"
            />
          </div>

          <div class="flex justify-end gap-2 pt-2">
            <button type="button" @click="closePlateModal" class="px-3 py-2 text-xs font-semibold text-gray-400 hover:text-white transition">Cancel</button>
            <button type="submit" :disabled="submittingPlate" class="px-4 py-2 text-xs font-bold text-gray-900 bg-teal-500 hover:bg-teal-400 rounded-lg transition disabled:opacity-50">
              {{ submittingPlate ? 'Updating...' : 'Update Registration' }}
            </button>
          </div>
        </form>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { 
  Loader2, ShoppingBag, Shield, Wrench, History, 
  ShieldCheck, CheckCircle, AlertOctagon, Ban, Trash2, Edit2, X, UserPlus, UserRound, FileText
} from 'lucide-vue-next'

// Firebase Data Connect SDK imports mapping to your schema structure
import { 
  getRickshawByPlate,
  getAssignmentHistoryForRickshaw,
  listRemittancesByRickshawAndDateRange,
  listExpensesByRickshaw,
  listAllOperators,
  updateRickshawStatus,
  deleteRickshaw,
  createAssignment,
  endAssignment,
  updateRickshaw // Used here as a placeholder for the generated PK plate update mutation
} from '../generated/dataconnect'

const route = useRoute()
const router = useRouter()

const plateNumber = computed(() => route.params.plateNumber)
const loading = ref(false)
const rickshaw = ref(null)
const assignmentHistory = ref([])

// Stats counters connected with dynamic calculations
const stats = ref({
  revenue: 0,
  remittance: 0,
  deficit: 0,
  expenses: 0
})

/* ─── Profile Data Loader ───────────────────────────────────────────── */
const loadAssetProfile = async () => {
  if (!plateNumber.value) return
  loading.value = true
  
  try {
    // 1. Fetch main asset specification info
    const res = await getRickshawByPlate({ plateNumber: plateNumber.value })
    if (res.data?.rickshaw) {
      rickshaw.value = res.data.rickshaw
    } else {
      rickshaw.value = null // Not found state
      return
    }

    // 2. Load assignments and driver history
    const assignRes = await getAssignmentHistoryForRickshaw({ plateNumber: plateNumber.value })
    if (assignRes.data?.assignments) {
      assignmentHistory.value = assignRes.data.assignments
    }

    // 3. Load operational stats (from genesis standard tracking date to future bound)
    const startDate = '1970-01-01'
    const endDate = '2099-12-31'
    
    // Parse remittances
    const remRes = await listRemittancesByRickshawAndDateRange({ 
      plateNumber: plateNumber.value, 
      startDate, 
      endDate 
    })
    
    // Parse expenses
    const expRes = await listExpensesByRickshaw({ plateNumber: plateNumber.value })

    let totalExpected = 0
    let totalPaid = 0
    let totalExpenses = 0

    if (remRes.data?.remittances) {
      remRes.data.remittances.forEach(r => {
        totalExpected += (Number(r.expectedAmount) || 0)
        totalPaid += (Number(r.amountPaid) || 0)
      })
    }

    if (expRes.data?.expenses) {
      expRes.data.expenses.forEach(e => {
        totalExpenses += (Number(e.amount) || 0)
      })
    }

    stats.value.revenue = totalExpected
    stats.value.remittance = totalPaid
    stats.value.deficit = Math.max(totalExpected - totalPaid, 0)
    stats.value.expenses = totalExpenses

  } catch (err) {
    console.error('Failure extracting individual vehicle parameters:', err)
  } finally {
    loading.value = false
  }
}

// Watch for route configuration changes to reload context parameters
watch(plateNumber, () => {
  loadAssetProfile()
}, { immediate: true })

/* ─── Computed Values ───────────────────────────────────────────────── */
const activeAssignment = computed(() => {
  return assignmentHistory.value.find(a => !a.endDate) || null
})

const activeAssignmentId = computed(() => activeAssignment.value?.id || null)

const activeDriverName = computed(() => {
  return activeAssignment.value?.operator?.name || 'Unassigned'
})

/* ─── Tabs Configuration ────────────────────────────────────────────── */
const activeTab = ref('purchase')
const tabItems = [
  { id: 'purchase', shortName: 'Purchase', icon: ShoppingBag },
  { id: 'insurance', shortName: 'Insurance', icon: Shield },
  { id: 'history', shortName: 'Assignment History', icon: History }
]

/* ─── Action Dispatcher Implementation ──────────────────────────────── */
const updateStatus = async (targetStatus) => {
  if (!confirm(`Are you sure you want to shift status constraint of ${plateNumber.value} to ${targetStatus}?`)) return
  try {
    await updateRickshawStatus({ plateNumber: plateNumber.value, status: targetStatus })
    if (rickshaw.value) rickshaw.value.status = targetStatus
    alert(`Unit status modified cleanly to ${targetStatus}.`)
  } catch (err) {
    console.error('Status transition failure:', err)
    alert('Failed to modify operational state.')
  }
}

const deleteRegistry = async () => {
  if (!confirm(`CRITICAL WARNING: Permanently wipe ${plateNumber.value} registry profile from the tracking core?`)) return
  try {
    await deleteRickshaw({ plateNumber: plateNumber.value })
    alert('Registry file eradicated safely.')
    router.push('/rickshaws')
  } catch (err) {
    console.error('Eradication fault:', err)
    alert('Could not delete record profile.')
  }
}

/* ─── Modal Dialog: Operator Assignment Core ─────────────────────────── */
const showAssignmentModal = ref(false)
const selectedOperatorId = ref('')
const assignmentStartDate = ref(new Date().toISOString().split('T')[0])
const activeOperators = ref([])
const submittingAssignment = ref(false)

const openAssignmentModal = async () => {
  showAssignmentModal.value = true
  try {
    const res = await listAllOperators()
    if (res.data?.operators) {
      // Filter out only active driver records
      activeOperators.value = res.data.operators.filter(op => op.isActive)
    }
  } catch (err) {
    console.error('Error fetching dynamic operators list:', err)
  }
}

const closeAssignmentModal = () => {
  showAssignmentModal.value = false
  selectedOperatorId.value = ''
}

const submitAssignment = async () => {
  if (!selectedOperatorId.value) return
  submittingAssignment.value = true
  try {
    // End active lifecycle statement first if one exists
    if (activeAssignmentId.value) {
      await endAssignment({
        id: activeAssignmentId.value,
        endDate: assignmentStartDate.value
      })
    }

    // Insert new assignment
    await createAssignment({
      operatorId: selectedOperatorId.value,
      rickshawPlateNumber: plateNumber.value,
      startDate: assignmentStartDate.value
    })

    alert('Operator linked cleanly to asset tracking cluster.')
    closeAssignmentModal()
    await loadAssetProfile()
  } catch (err) {
    console.error('Assignment linking error:', err)
    alert('Failed to save operation pairing reference.')
  } finally {
    submittingAssignment.value = false
  }
}

/* ─── Modal Dialog: Plate Update Core ───────────────────────────────── */
const showPlateModal = ref(false)
const newPlateNumber = ref('')
const submittingPlate = ref(false)

const openPlateModal = () => {
  newPlateNumber.value = plateNumber.value
  showPlateModal.value = true
}

const closePlateModal = () => {
  showPlateModal.value = false
}

const submitPlateChange = async () => {
  const updatedPlate = newPlateNumber.value.trim().toUpperCase()
  if (!updatedPlate || updatedPlate === plateNumber.value) {
    closePlateModal()
    return
  }
  
  submittingPlate.value = true
  try {
    // Assuming your Data Connect supports altering primary key fields via standard updates
    await updateRickshaw({ plateNumber: plateNumber.value, newPlateNumber: updatedPlate })
    
    alert('Registry identity modified successfully.')
    closePlateModal()
    
    // Reroute tracking context to the new workspace route
    router.push(`/rickshaws/${updatedPlate}`)
  } catch (err) {
    console.error('Error processing parameter update:', err)
    alert('Could not update vehicle registration entry.')
  } finally {
    submittingPlate.value = false
  }
}

/* ─── Display Format Utility Components ──────────────────────────────── */
const formatCurrency = (val) => {
  if (val === null || val === undefined) return 'KES 0.00'
  return `KES ${Number(val).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

const formatDisplayDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-KE', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}
</script>

<style scoped>
.scrollbar-none::-webkit-scrollbar {
  display: none;
}
.scrollbar-none {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>