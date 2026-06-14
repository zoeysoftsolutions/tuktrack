<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-12">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-100 tracking-tight">Fleet Remittances</h1>
        <p class="text-sm text-gray-400 mt-1">Track daily operator collections and M-Pesa settlements.</p>
      </div>
      <button 
        @click="openModal" 
        class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 transition-colors shadow-sm shadow-teal-500/20"
      >
        <Banknote class="w-4 h-4" />
        Log Settlement
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Remitted</p>
        <h3 class="text-2xl font-bold text-gray-100">KES {{ totalRemitted.toLocaleString() }}</h3>
        <p class="text-xs text-gray-500 mt-1">Collected across active period</p>
      </div>
      
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-red-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Outstanding Deficit</p>
        <h3 class="text-2xl font-bold text-red-400">KES {{ outstandingDeficit.toLocaleString() }}</h3>
        <p class="text-xs text-gray-500 mt-1">Expected vs collected gap</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Payments Logged</p>
        <h3 class="text-2xl font-bold text-gray-100">{{ remittancesList.length }} Entries</h3>
        <p class="text-xs text-gray-500 mt-1">Historical database records</p>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col">
      
      <div class="p-4 border-b border-gray-800 bg-gray-900/50">
        <div class="relative max-w-md w-full">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search by plate number, M-Pesa code, or phone..." 
            class="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
          >
        </div>
      </div>

      <div class="overflow-x-auto">
        <div v-if="loading" class="p-12 flex justify-center items-center flex-col gap-3">
          <Loader2 class="w-6 h-6 text-teal-500 animate-spin" />
          <span class="text-sm text-gray-400">Syncing remittances...</span>
        </div>
        
        <table v-else-if="filteredRemittances.length > 0" class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-950/50 border-b border-gray-800">
            <tr>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Rickshaw Unit</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment Details</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Amount Paid</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-for="rem in filteredRemittances" :key="rem.id" class="hover:bg-gray-800/30 transition-colors group">
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-200">{{ formatDate(rem.paymentDate) }}</div>
              </td>
              <td class="px-6 py-4">
                <span class="inline-flex items-center px-2 py-1 rounded text-xs font-bold bg-gray-800 text-gray-300 border border-gray-700 font-mono">
                  {{ rem.rickshaw?.plateNumber ?? '—' }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div v-if="rem.mpesaConfirmationCode" class="flex flex-col">
                  <span class="text-sm font-medium text-teal-400 tracking-wide">{{ rem.mpesaConfirmationCode }}</span>
                  <span class="text-xs text-gray-500 mt-0.5">{{ rem.senderPhoneNumber || 'No Phone Logged' }}</span>
                </div>
                <span v-else class="inline-flex items-center px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                  Cash Settlement
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <div :class="rem.amountPaid >= rem.expectedAmount ? 'text-emerald-400' : 'text-red-400'" class="text-sm font-semibold">
                  KES {{ (rem.amountPaid ?? 0).toLocaleString() }}
                </div>
                <div class="text-[10px] text-gray-500 mt-0.5 uppercase tracking-wider">
                  Exp: {{ (rem.expectedAmount ?? 0).toLocaleString() }}
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="p-16 text-center flex flex-col items-center">
          <Banknote class="w-10 h-10 text-gray-700 mb-3" />
          <h3 class="text-gray-300 font-medium">No remittances found</h3>
          <p class="text-sm text-gray-500 mt-1">Adjust your search parameters or log a new settlement.</p>
        </div>
      </div>
    </div>

    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6" @mousedown.self="closeModal">
        <div class="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
          
          <div class="md:w-5/12 bg-gray-900 border-r border-gray-800 p-6 flex flex-col relative">
            <h3 class="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <CarFront class="w-4 h-4 text-gray-500" /> Target Asset
            </h3>
            
            <div class="space-y-4 flex-1">
              <div>
                <label class="block text-sm font-medium text-gray-400 mb-1.5">Select Rickshaw Unit</label>
                <select v-model="form.rickshawPlateNumber" class="w-full px-3 py-2.5 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 appearance-none">
                  <option value="">-- Choose Unit --</option>
                  <option v-for="tuk in rickshawsList" :key="tuk.plateNumber" :value="tuk.plateNumber">
                    {{ tuk.plateNumber }}
                  </option>
                </select>
              </div>

              <transition name="fade">
                <div v-if="selectedRickshawData" class="mt-4 bg-gray-950 border border-gray-800 rounded-xl overflow-hidden">
                  <div class="h-32 bg-gray-800 flex items-center justify-center border-b border-gray-800 relative">
                    <img v-if="selectedRickshawData.imageUrl" :src="selectedRickshawData.imageUrl" class="w-full h-full object-cover" />
                    <CarFront v-else class="w-12 h-12 text-gray-600" />
                    <div class="absolute bottom-2 right-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">
                      {{ selectedRickshawData.plateNumber }}
                    </div>
                  </div>
                  
                  <div class="p-4">
                    <p class="text-xs text-gray-500 font-medium uppercase tracking-wider mb-2">Current Operator</p>
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0">
                        <UserRound class="w-5 h-5 text-teal-500" />
                      </div>
                      <div>
                        <p class="text-sm font-semibold text-gray-200">{{ activeDriverName || 'No Active Assignment' }}</p>
                        <p class="text-xs text-gray-500">Responsible for daily settlement</p>
                      </div>
                    </div>
                  </div>
                </div>
              </transition>
            </div>
          </div>

          <div class="md:w-7/12 p-6 overflow-y-auto bg-gray-950 flex flex-col relative">
            <button @click="closeModal" class="absolute top-4 right-4 text-gray-500 hover:text-gray-300 bg-gray-900 rounded-md p-1.5 transition-colors">
              <X class="w-4 h-4" />
            </button>

            <div class="flex items-center justify-between mb-6">
              <h2 class="text-xl font-bold text-gray-100">Payment Details</h2>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-500">M-Pesa Auto-Extract</span>
                <button 
                  @click="toggleManualMode" 
                  class="relative inline-flex h-5 w-9 items-center rounded-full transition-colors"
                  :class="isManualMode ? 'bg-gray-700' : 'bg-teal-500'"
                >
                  <span 
                    class="inline-block h-3 w-3 transform rounded-full bg-white transition-transform"
                    :class="isManualMode ? 'translate-x-1' : 'translate-x-5'"
                  />
                </button>
              </div>
            </div>
            
            <div class="space-y-5 flex-1">
              
              <transition
                enter-active-class="transition-all duration-300 ease-out"
                enter-from-class="opacity-0 max-h-0 overflow-hidden"
                enter-to-class="opacity-100 max-h-40 overflow-hidden"
                leave-active-class="transition-all duration-200 ease-in"
                leave-from-class="opacity-100 max-h-40 overflow-hidden"
                leave-to-class="opacity-0 max-h-0 overflow-hidden"
              >
                <div v-if="!isManualMode">
                  <label class="block text-sm font-medium text-teal-400 mb-1.5 flex items-center gap-2">
                    <MessageSquareText class="w-4 h-4" /> Paste M-Pesa SMS
                  </label>
                  <textarea 
                    v-model="pastedMpesaMessage" 
                    rows="3" 
                    placeholder="e.g. OAH51Q3456 Confirmed. You have received Ksh1,000.00 from JOHN DOE 0712345678 on 21/5/26..." 
                    class="w-full px-3 py-2.5 bg-gray-900 border border-teal-500/30 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/50 resize-none transition-all"
                  ></textarea>
                </div>
              </transition>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 p-4 rounded-xl" :class="isManualMode ? '' : 'bg-gray-900/50 border border-gray-800'">
                
                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-1.5">Amount Paid (KES)</label>
                  <input 
                    type="number" 
                    v-model.number="form.amountPaid" 
                    :disabled="!isManualMode"
                    class="w-full px-3 py-2 bg-gray-900 border border-gray-800 rounded-md text-sm text-gray-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:border-teal-500/50"
                  >
                </div>

                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-1.5">M-Pesa Code</label>
                  <input 
                    type="text" 
                    v-model="form.mpesaConfirmationCode" 
                    :disabled="!isManualMode"
                    class="w-full px-3 py-2 bg-gray-900 border border-gray-800 rounded-md text-sm font-mono text-teal-400 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:border-teal-500/50 uppercase"
                  >
                </div>

                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-1.5">Sender Phone</label>
                  <input 
                    type="text" 
                    v-model="form.senderPhoneNumber" 
                    :disabled="!isManualMode"
                    class="w-full px-3 py-2 bg-gray-900 border border-gray-800 rounded-md text-sm text-gray-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:border-teal-500/50"
                  >
                </div>

                <div>
                  <label class="block text-xs font-medium text-gray-400 mb-1.5">Transaction Date</label>
                  <input 
                    type="date" 
                    v-model="form.paymentDate" 
                    :disabled="!isManualMode"
                    class="w-full px-3 py-2 bg-gray-900 border border-gray-800 rounded-md text-sm text-gray-200 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus:border-teal-500/50 [color-scheme:dark]"
                  >
                </div>

              </div>

              <div class="pt-2 border-t border-gray-800/60 mt-2">
                <label class="block text-sm font-medium text-gray-400 mb-1.5">Expected Daily Target (KES)</label>
                <input 
                  type="number" 
                  v-model.number="form.expectedAmount" 
                  class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50"
                >
                <p class="text-[10px] text-gray-500 mt-1">Adjust if operator was granted a partial waiver.</p>
              </div>
              
              <div v-if="submitError" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-sm text-red-400 flex items-start gap-2">
                <AlertTriangle class="w-4 h-4 mt-0.5 shrink-0" />
                <span>{{ submitError }}</span>
              </div>
            </div>

            <div class="mt-8 pt-4 border-t border-gray-800 flex justify-end gap-3">
              <button @click="closeModal" class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-gray-200 transition-colors">
                Cancel
              </button>
              <button 
                @click="saveRemittance"
                :disabled="submitting || !isFormValid"
                class="flex items-center gap-2 px-5 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm shadow-teal-500/20"
              >
                <Loader2 v-if="submitting" class="w-4 h-4 animate-spin" />
                <CheckCircle v-else class="w-4 h-4" />
                {{ submitting ? 'Saving...' : 'Confirm Remittance' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { listAllRemittancesInDateRange, listRickshawsWithCurrentOperator, createRemittance } from '../generated/dataconnect'
import { Banknote, Search, Loader2, X, CarFront, UserRound, MessageSquareText, CheckCircle, AlertTriangle } from 'lucide-vue-next'

const DAILY_RATE = 1000 

/* ─── State ─────────────────────────────────────────────────────────── */
const loading      = ref(true)
const submitting   = ref(false)
const submitError  = ref('')
const isModalOpen  = ref(false)
const isManualMode = ref(false) // Toggle for manual cash entry vs M-Pesa extract

// Table state
const remittancesList = ref([])
const rickshawsList   = ref([])
const searchQuery     = ref('')

// Form state
const initialFormState = {
  rickshawPlateNumber: '',
  amountPaid:          null,
  expectedAmount:      DAILY_RATE,
  paymentDate:         new Date().toISOString().split('T')[0],
  mpesaTransactionId:  '',
  mpesaConfirmationCode: '',
  senderPhoneNumber:   '',
}
const form = ref({ ...initialFormState })
const pastedMpesaMessage = ref('')

/* ─── Fetch Data ────────────────────────────────────────────────────── */
const fetchRemittancesData = async () => {
  try {
    loading.value = true
    const endDate   = new Date().toISOString().split('T')[0]
    const startObj  = new Date(); startObj.setDate(startObj.getDate() - 90)
    const startDate = startObj.toISOString().split('T')[0]

    const [remittanceRes, rickshawRes] = await Promise.all([
      listAllRemittancesInDateRange({ startDate, endDate }),
      listRickshawsWithCurrentOperator(),
    ])
    remittancesList.value = remittanceRes.data?.remittances ?? []
    rickshawsList.value   = rickshawRes.data?.rickshaws     ?? []
  } catch (err) {
    console.error('Failed loading remittances ledger:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchRemittancesData()
})

/* ─── Data Extraction & Watchers ────────────────────────────────────── */

watch(pastedMpesaMessage, (newVal) => {
  if (isManualMode.value || !newVal) return

  // 1. Extract Code (10 alphanumeric chars at start of message usually)
  const codeMatch = newVal.match(/^[A-Z0-9]{10}/)
  if (codeMatch) form.value.mpesaConfirmationCode = codeMatch[0]

  // 2. Extract Amount (Looks for Ksh followed by numbers)
  const amountMatch = newVal.match(/Ksh\s*([\d,]+(\.\d{2})?)/i)
  if (amountMatch) {
    form.value.amountPaid = parseFloat(amountMatch[1].replace(/,/g, ''))
  }

  // 3. Extract Phone (Common Kenyan formats: 07.., 01.., 254..)
  const phoneMatch = newVal.match(/(07\d{8}|01\d{8}|2547\d{8}|2541\d{8})/)
  if (phoneMatch) form.value.senderPhoneNumber = phoneMatch[0]

  // 4. Extract Date (Looks for 'on DD/MM/YY' pattern)
  const dateMatch = newVal.match(/on\s+(\d{1,2}\/\d{1,2}\/\d{2,4})/i)
  if (dateMatch) {
    const parts = dateMatch[1].split('/')
    if (parts.length === 3) {
      let year = parseInt(parts[2])
      year += (year < 100) ? 2000 : 0 // Handle 2-digit years
      let month = parts[1].padStart(2, '0')
      let day = parts[0].padStart(2, '0')
      form.value.paymentDate = `${year}-${month}-${day}`
    }
  }
})

const toggleManualMode = () => {
  isManualMode.value = !isManualMode.value
  if (isManualMode.value) {
    pastedMpesaMessage.value = ''
  }
}

/* ─── Computeds (Filters, Stats & Previews) ─────────────────────────── */

const selectedRickshawData = computed(() => {
  if (!form.value.rickshawPlateNumber) return null
  return rickshawsList.value.find(r => r.plateNumber === form.value.rickshawPlateNumber) || null
})

const activeDriverName = computed(() => {
  if (!selectedRickshawData.value) return null
  const active = selectedRickshawData.value.assignments_on_rickshaw?.find(a => !a.endDate)
  return active?.operator?.name ?? null
})

const filteredRemittances = computed(() => {
  if (!searchQuery.value) return remittancesList.value
  const query = searchQuery.value.toLowerCase()
  return remittancesList.value.filter(rem => {
    return (rem.rickshaw?.plateNumber?.toLowerCase().includes(query)) ||
           (rem.mpesaConfirmationCode?.toLowerCase().includes(query)) ||
           (rem.senderPhoneNumber?.includes(query))
  }).sort((a, b) => new Date(b.paymentDate) - new Date(a.paymentDate))
})

const totalRemitted = computed(() =>
  remittancesList.value.reduce((sum, r) => sum + (r.amountPaid ?? 0), 0)
)

const outstandingDeficit = computed(() =>
  remittancesList.value.reduce((sum, r) => {
    const gap = (r.expectedAmount ?? 0) - (r.amountPaid ?? 0)
    return gap > 0 ? sum + gap : sum
  }, 0)
)

/* ─── Form Validation & Helpers ─────────────────────────────────────── */
const isFormValid = computed(() =>
  !!form.value.rickshawPlateNumber &&
  !!form.value.amountPaid &&
  form.value.amountPaid > 0 &&
  !!form.value.paymentDate &&
  !!form.value.expectedAmount &&
  form.value.expectedAmount > 0
)

const formatDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-KE', { 
    month: 'short', day: 'numeric', year: 'numeric' 
  })
}

/* ─── Modal Handlers & Mutations ────────────────────────────────────── */
const openModal = () => {
  form.value = { ...initialFormState, paymentDate: new Date().toISOString().split('T')[0] }
  pastedMpesaMessage.value = ''
  submitError.value = ''
  isManualMode.value = false // Default to smart extraction
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const saveRemittance = async () => {
  if (!isFormValid.value) return
  submitError.value = ''
  try {
    submitting.value = true
    await createRemittance({
      rickshawPlateNumber:   form.value.rickshawPlateNumber,
      amountPaid:            form.value.amountPaid,
      expectedAmount:        form.value.expectedAmount,
      paymentDate:           form.value.paymentDate,
      mpesaTransactionId:    form.value.mpesaTransactionId?.trim()    || null,
      mpesaConfirmationCode: form.value.mpesaConfirmationCode?.trim() || null,
      senderPhoneNumber:     form.value.senderPhoneNumber?.trim()     || null,
    })
    await fetchRemittancesData()
    closeModal()
  } catch (err) {
    console.error('Remittance submission mutation failure:', err)
    submitError.value = 'Failed to save remittance. Please check your network and try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
/* Optional custom scrollbar for text area */
textarea::-webkit-scrollbar {
  width: 6px;
}
textarea::-webkit-scrollbar-thumb {
  background-color: #374151;
  border-radius: 4px;
}
</style>