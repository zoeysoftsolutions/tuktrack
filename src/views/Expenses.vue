<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-12">
    
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-100 tracking-tight">Fleet Expenses</h1>
        <p class="text-sm text-gray-400 mt-1">Track operational costs, upload receipts, and monitor spending.</p>
      </div>
      <button 
        @click="openModal" 
        class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 transition-colors shadow-sm shadow-teal-500/20"
      >
        <Plus class="w-4 h-4" />
        Log Expense
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-red-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Expenses</p>
        <h3 class="text-2xl font-bold text-gray-100">KES {{ totalExpensesAmount.toLocaleString() }}</h3>
        <p class="text-xs text-gray-500 mt-1">Cumulative fleet costs</p>
      </div>
      
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-yellow-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Highest Cost Center</p>
        <h3 class="text-2xl font-bold text-gray-100 truncate">{{ topCategory }}</h3>
        <p class="text-xs text-gray-500 mt-1">Primary source of spend</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">General Fleet Costs</p>
        <h3 class="text-2xl font-bold text-gray-100">KES {{ generalExpensesAmount.toLocaleString() }}</h3>
        <p class="text-xs text-gray-500 mt-1">Non-vehicle-specific outlays</p>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col">
      
      <div class="p-4 border-b border-gray-800 flex flex-col sm:flex-row gap-4 justify-between bg-gray-900/50">
        <div class="relative max-w-md w-full">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search by description or plate number..." 
            class="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
          >
        </div>
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <Filter class="w-4 h-4 text-gray-500 shrink-0" />
          <select 
            v-model="filterCategory" 
            class="w-full sm:w-48 px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 appearance-none"
          >
            <option value="">All Categories</option>
            <option v-for="cat in availableCategories" :key="cat" :value="cat">{{ cat }}</option>
          </select>
        </div>
      </div>

      <div class="overflow-x-auto">
        <div v-if="loading" class="p-12 flex justify-center items-center flex-col gap-3">
          <Loader2 class="w-6 h-6 text-teal-500 animate-spin" />
          <span class="text-sm text-gray-400">Syncing ledger...</span>
        </div>
        
        <table v-else-if="filteredExpenses.length > 0" class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-950/50 border-b border-gray-800">
            <tr>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date & Entity</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider w-full">Description</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr v-for="exp in filteredExpenses" :key="exp.id" class="hover:bg-gray-800/30 transition-colors group">
              <td class="px-6 py-4">
                <div class="text-sm font-medium text-gray-200">{{ formatDate(exp.expenseDate) }}</div>
                <div class="text-xs text-gray-500 mt-0.5">{{ exp.rickshaw?.plateNumber ?? 'General Fleet' }}</div>
              </td>
              <td class="px-6 py-4">
                <span :class="['inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border', getCategoryBadgeClass(exp.category)]">
                  {{ exp.category }}
                </span>
              </td>
              <td class="px-6 py-4 text-sm text-gray-400 truncate max-w-md white-space-normal">
                {{ exp.description }}
              </td>
              <td class="px-6 py-4 text-sm font-semibold text-right text-red-400">
                KES {{ (exp.amount ?? 0).toLocaleString() }}
              </td>
            </tr>
          </tbody>
        </table>

        <div v-else class="p-16 text-center flex flex-col items-center">
          <Receipt class="w-10 h-10 text-gray-700 mb-3" />
          <h3 class="text-gray-300 font-medium">No expenses found</h3>
          <p class="text-sm text-gray-500 mt-1">Try adjusting your search or filter parameters.</p>
        </div>
      </div>
    </div>

    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6" @mousedown.self="closeModal">
        <div class="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
          
          <div class="md:w-5/12 bg-gray-900 border-r border-gray-800 p-6 flex flex-col">
            <h3 class="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4 flex items-center gap-2">
              <ImageIcon class="w-4 h-4 text-gray-500" /> Receipt Proof
            </h3>
            
            <div class="flex-1 flex flex-col justify-center">
              <label 
                v-if="!receiptPreview"
                class="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-800 border-dashed rounded-xl cursor-pointer bg-gray-950/50 hover:bg-gray-800/50 hover:border-teal-500/30 transition-all group"
              >
                <div class="flex flex-col items-center justify-center pt-5 pb-6">
                  <UploadCloud class="w-10 h-10 text-gray-600 group-hover:text-teal-500 transition-colors mb-3" />
                  <p class="text-sm text-gray-400 font-medium">Click to upload receipt</p>
                  <p class="text-xs text-gray-600 mt-1">PNG, JPG up to 5MB</p>
                </div>
                <input type="file" class="hidden" accept="image/*" @change="handleFileUpload" />
              </label>

              <div v-else class="relative w-full h-full min-h-[16rem] rounded-xl overflow-hidden border border-gray-700 bg-black group">
                <img :src="receiptPreview" alt="Receipt preview" class="w-full h-full object-contain" />
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <button @click="removeReceipt" class="px-3 py-1.5 bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg text-sm font-medium hover:bg-red-500/30 transition-colors">
                    Remove Image
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="md:w-7/12 p-6 overflow-y-auto bg-gray-950 flex flex-col relative">
            <button @click="closeModal" class="absolute top-4 right-4 text-gray-500 hover:text-gray-300 bg-gray-900 rounded-md p-1.5 transition-colors">
              <X class="w-4 h-4" />
            </button>

            <h2 class="text-xl font-bold text-gray-100 mb-6">Expense Details</h2>
            
            <div class="space-y-5 flex-1">
              <div>
                <label class="block text-sm font-medium text-gray-400 mb-1.5">Associated Unit</label>
                <select v-model="form.rickshawPlateNumber" class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 appearance-none">
                  <option value="">General Fleet (Non-Vehicle Specific)</option>
                  <option v-for="tuk in rickshawsList" :key="tuk.plateNumber" :value="tuk.plateNumber">
                    🛺 {{ tuk.plateNumber }}
                  </option>
                </select>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label class="block text-sm font-medium text-gray-400 mb-1.5">Cost Category</label>
                  <select v-model="form.category" class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 appearance-none">
                    <option v-for="cat in availableCategories" :key="cat" :value="cat">{{ cat }}</option>
                  </select>
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-400 mb-1.5">Amount (KES)</label>
                  <input type="number" v-model.number="form.amount" placeholder="0.00" class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500/50">
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-400 mb-1.5">Transaction Date</label>
                <input type="date" v-model="form.expenseDate" class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 [color-scheme:dark]">
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-400 mb-1.5">Explanatory Description</label>
                <textarea v-model="form.description" rows="3" placeholder="Specify itemized breakdown details..." class="w-full px-3 py-2.5 bg-gray-900 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-teal-500/50 resize-none"></textarea>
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
                @click="submitExpense"
                :disabled="submitting || !isFormValid"
                class="flex items-center gap-2 px-5 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm shadow-teal-500/20"
              >
                <Loader2 v-if="submitting" class="w-4 h-4 animate-spin" />
                <CheckCircle v-else class="w-4 h-4" />
                {{ submitting ? 'Saving...' : 'Save Expense' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { listAllExpenses, listAllRickshaws, createExpense } from '../generated/dataconnect'
import { Plus, Search, Filter, Loader2, Receipt, X, Image as ImageIcon, UploadCloud, CheckCircle, AlertTriangle } from 'lucide-vue-next'

/* ─── State ─────────────────────────────────────────────────────────── */
const loading      = ref(true)
const submitting   = ref(false)
const submitError  = ref('')
const isModalOpen  = ref(false)

// Table state
const expensesList  = ref([])
const rickshawsList = ref([])
const searchQuery   = ref('')
const filterCategory = ref('')

// Form state
const initialFormState = {
  rickshawPlateNumber: '',
  category: 'Maintenance & Repair',
  amount: null,
  expenseDate: new Date().toISOString().split('T')[0],
  description: '',
}
const form = ref({ ...initialFormState })

// Receipt state (Prepared for future storage bucket upload integration)
const receiptFile    = ref(null)
const receiptPreview = ref(null)

const availableCategories = [
  'Maintenance & Repair',
  'Fuel Allocation',
  'Licensing & Fines',
  'Insurance Installment',
  'Other Operational'
]

/* ─── Fetch Data ────────────────────────────────────────────────────── */
const fetchExpensesData = async () => {
  try {
    loading.value = true
    const [expenseRes, rickshawRes] = await Promise.all([
      listAllExpenses(),
      listAllRickshaws(),
    ])
    // Fallback to empty arrays safely based on SDK response structures
    expensesList.value  = expenseRes.data?.expenses  ?? []
    rickshawsList.value = rickshawRes.data?.rickshaws ?? []
  } catch (err) {
    console.error('Failed loading expenses ledger:', err)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchExpensesData()
})

/* ─── Computeds (Filters & Stats) ───────────────────────────────────── */
const filteredExpenses = computed(() => {
  return expensesList.value.filter(exp => {
    const searchTarget = `${exp.description || ''} ${exp.rickshaw?.plateNumber || ''}`.toLowerCase()
    const matchesSearch = !searchQuery.value || searchTarget.includes(searchQuery.value.toLowerCase())
    const matchesCategory = !filterCategory.value || exp.category === filterCategory.value
    
    return matchesSearch && matchesCategory
  }).sort((a, b) => new Date(b.expenseDate) - new Date(a.expenseDate)) // Sort newest first
})

const totalExpensesAmount = computed(() =>
  expensesList.value.reduce((sum, e) => sum + (e.amount ?? 0), 0)
)

const generalExpensesAmount = computed(() =>
  expensesList.value
    .filter(e => !e.rickshaw?.plateNumber)
    .reduce((sum, e) => sum + (e.amount ?? 0), 0)
)

const topCategory = computed(() => {
  if (!expensesList.value.length) return '—'
  const totals = {}
  expensesList.value.forEach(e => {
    totals[e.category] = (totals[e.category] ?? 0) + (e.amount ?? 0)
  })
  return Object.entries(totals).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—'
})

/* ─── Form Validation & Helpers ─────────────────────────────────────── */
const isFormValid = computed(() =>
  !!form.value.category &&
  !!form.value.amount &&
  form.value.amount > 0 &&
  !!form.value.expenseDate &&
  !!form.value.description.trim()
)

const formatDate = (dateString) => {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-KE', { 
    month: 'short', day: 'numeric', year: 'numeric' 
  })
}

const getCategoryBadgeClass = (category) => {
  switch (category) {
    case 'Maintenance & Repair':  return 'bg-red-500/10 text-red-400 border-red-500/20'
    case 'Fuel Allocation':       return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
    case 'Licensing & Fines':     return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
    case 'Insurance Installment': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
    default:                      return 'bg-gray-800 text-gray-300 border-gray-700'
  }
}

/* ─── Modal & Upload Handlers ───────────────────────────────────────── */
const openModal = () => {
  form.value = { ...initialFormState, expenseDate: new Date().toISOString().split('T')[0] }
  removeReceipt()
  submitError.value = ''
  isModalOpen.value = true
}

const closeModal = () => {
  isModalOpen.value = false
}

const handleFileUpload = (e) => {
  const file = e.target.files[0]
  if (!file) return
  receiptFile.value = file
  receiptPreview.value = URL.createObjectURL(file)
}

const removeReceipt = () => {
  receiptFile.value = null
  if (receiptPreview.value) {
    URL.revokeObjectURL(receiptPreview.value)
    receiptPreview.value = null
  }
}

/* ─── Mutation ──────────────────────────────────────────────────────── */
const submitExpense = async () => {
  if (!isFormValid.value) return
  submitError.value = ''
  try {
    submitting.value = true

    // Note: The Firebase Storage upload for the receiptFile should occur here
    // before the database mutation, yielding a URL string. 
    // e.g. const url = await uploadImageToFirebase(receiptFile.value)

    await createExpense({
      rickshawPlateNumber: form.value.rickshawPlateNumber || null,
      description:         form.value.description.trim(),
      amount:              form.value.amount,
      expenseDate:         form.value.expenseDate,
      category:            form.value.category,
      // receiptUrl: url (if added to your schema in the future)
    })

    await fetchExpensesData()
    closeModal()
  } catch (err) {
    console.error('Expense submission mutation failure:', err)
    submitError.value = 'Failed to save expense. Please check your network and try again.'
  } finally {
    submitting.value = false
  }
}
</script>