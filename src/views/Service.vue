<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-12 p-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div class="flex items-center gap-3">
          <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Rickshaw</span>
          <select v-model="selectedPlate" @change="onPlateChange" class="bg-gray-950 border border-gray-800 rounded-lg px-3 py-1.5 text-sm text-gray-100 focus:outline-none focus:border-teal-500 transition-colors">
            <option value="all">All Fleet</option>
            <option v-for="tuk in fleetList" :key="tuk.plateNumber" :value="tuk.plateNumber">
              {{ tuk.plateNumber }} — {{ tuk.driverName }}
            </option>
          </select>
        </div>
      <button 
        @click="showServiceModal = true" 
        class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 transition-colors shadow-sm shadow-teal-500/20"
      >
        <Plus class="w-4 h-4" /> Log Service
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-teal-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Maintenance Cost</p>
        <h3 class="text-2xl font-bold text-gray-100">KES {{ totalServiceCost.toLocaleString() }}</h3>
        <p class="text-xs text-gray-500 mt-1">Cumulative service outlays</p>
      </div>
      
      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Total Logs Filed</p>
        <h3 class="text-2xl font-bold text-gray-100">{{ services.length }} Records</h3>
        <p class="text-xs text-gray-500 mt-1">Active workshop history events</p>
      </div>

      <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 relative overflow-hidden">
        <div class="absolute -right-4 -top-4 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl"></div>
        <p class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Last Logged Odometer</p>
        <h3 class="text-2xl font-bold text-gray-100">{{ latestMileage.toLocaleString() }} KM</h3>
        <p class="text-xs text-gray-500 mt-1">Latest mechanical baseline</p>
      </div>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden flex flex-col">
      <div class="p-4 border-b border-gray-800 flex flex-col sm:flex-row gap-4 justify-between bg-gray-900/50">
        <div class="relative max-w-md w-full">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search by description or mechanic..." 
            class="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all"
          >
        </div>
        <div class="flex items-center gap-2 w-full sm:w-auto">
          <Filter class="w-4 h-4 text-gray-500 shrink-0" />
          <select 
            v-model="filterType" 
            class="w-full sm:w-48 px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 focus:outline-none focus:border-teal-500/50 appearance-none"
          >
            <option value="">All Service Types</option>
            <option value="Maintenance">Maintenance</option>
            <option value="Repair">Repair</option>
            <option value="Overhaul">Overhaul</option>
            <option value="Inspection">Inspection</option>
          </select>
        </div>
      </div>

      <div class="p-6">
        <h3 class="text-xs font-bold text-gray-500 uppercase tracking-widest mb-6">History & Maintenance Timeline</h3>
        
        <div v-if="filteredServices.length > 0" class="relative border-l-2 border-gray-800 ml-2 space-y-8">
          <div v-for="log in filteredServices" :key="log.id" class="relative pl-8 group">
            <div 
              class="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-gray-900 transition-transform group-hover:scale-110" 
              :class="getBadgeDotClass(log.serviceType)"
            ></div>
            
            <div class="bg-gray-950 p-4 rounded-lg border border-gray-800 hover:border-gray-700/80 transition-colors">
              <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-xs font-bold text-teal-400 flex items-center gap-1 bg-teal-500/5 px-2 py-0.5 rounded">
                    <Calendar class="w-3 h-3" />
                    {{ log.serviceDate }}
                  </span>
                  <span :class="['text-[10px] uppercase font-bold px-2 py-0.5 rounded-md border tracking-wider', getBadgeClass(log.serviceType)]">
                    {{ log.serviceType }}
                  </span>
                </div>
                <span class="text-sm font-semibold text-gray-200">
                  KES {{ (log.cost ?? 0).toLocaleString() }}
                </span>
              </div>
              
              <p class="text-sm text-gray-300 leading-relaxed">{{ log.description }}</p>
              
              <div class="mt-4 pt-3 border-t border-gray-900 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-500">
                <span class="flex items-center gap-1.5">
                  <User class="w-3.5 h-3.5 text-gray-600" />
                  Mechanic: <strong class="text-gray-300 font-medium">{{ log.mechanicName || 'Not specified' }}</strong>
                </span>
                <span class="flex items-center gap-1.5">
                  <Gauge class="w-3.5 h-3.5 text-gray-600" />
                  Odometer: <strong class="text-gray-300 font-medium">{{ (log.mileageAtService ?? 0).toLocaleString() }} KM</strong>
                </span>
                <a 
                  v-if="log.receiptUrl" 
                  :href="log.receiptUrl" 
                  target="_blank" 
                  class="flex items-center gap-1 text-teal-500 hover:text-teal-400 transition-colors font-medium ml-auto sm:ml-0"
                >
                  <Paperclip class="w-3 h-3" /> View Receipt
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div v-else class="text-center py-12 flex flex-col items-center justify-center text-gray-500">
          <Wrench class="w-8 h-8 text-gray-700 mb-2" />
          <p class="text-sm italic">No records match your criteria.</p>
        </div>
      </div>
    </div>

    <div v-if="showServiceModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-lg p-6 shadow-2xl flex flex-col max-h-[90vh]">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-base font-bold text-white">Log Fleet Service Record</h2>
          <button @click="closeServiceModal" class="text-gray-500 hover:text-gray-300">
            <X class="w-5 h-5" />
          </button>
        </div>
        
        <form @submit.prevent="submitService" class="space-y-4 overflow-y-auto pr-1">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400">Service Type *</label>
              <select v-model="newService.serviceType" required class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50">
                <option value="Maintenance">Maintenance</option>
                <option value="Repair">Repair</option>
                <option value="Overhaul">Overhaul</option>
                <option value="Inspection">Inspection</option>
              </select>
            </div>

            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400">Service Date *</label>
              <input v-model="newService.serviceDate" type="date" required class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50" />
            </div>

            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400">Mileage at Service (KM) *</label>
              <input v-model.number="newService.mileageAtService" type="number" min="0" required placeholder="e.g. 14200" class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50" />
            </div>

            <div class="space-y-1">
              <label class="text-xs font-semibold text-gray-400">Cost (KES) *</label>
              <input v-model.number="newService.cost" type="number" min="0" required placeholder="e.g. 3500" class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50" />
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-gray-400">Mechanic / Garage Name</label>
            <input v-model="newService.mechanicName" placeholder="Enter service engineer or workshop center details" class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50" />
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-gray-400">Detailed Description *</label>
            <textarea v-model="newService.description" rows="3" required placeholder="Describe issues fixed, replacement parts used..." class="w-full bg-gray-950 border border-gray-800 p-2 text-sm text-gray-200 rounded-lg focus:outline-none focus:border-teal-500/50 resize-none"></textarea>
          </div>

          <div class="space-y-2">
            <label class="text-xs font-semibold text-gray-400">Receipt / Invoice Document</label>
            
            <div v-if="!receiptPreview" class="border-2 border-dashed border-gray-800 hover:border-teal-500/50 rounded-lg p-4 transition-colors flex flex-col items-center justify-center cursor-pointer relative bg-gray-950/40">
              <input type="file" @change="handleFileUpload" accept="image/*,application/pdf" class="absolute inset-0 opacity-0 cursor-pointer" />
              <Paperclip class="w-5 h-5 text-gray-500 mb-1" />
              <span class="text-xs text-gray-400">Click to upload receipt photo or PDF statement</span>
            </div>

            <div v-else class="flex items-center justify-between bg-gray-950 p-3 rounded-lg border border-gray-800">
              <div class="flex items-center gap-3 truncate">
                <div class="w-10 h-10 rounded bg-gray-900 border border-gray-800 flex items-center justify-center text-teal-400 font-bold text-xs shrink-0 overflow-hidden">
                  <img v-if="receiptFile?.type?.startsWith('image/')" :src="receiptPreview" class="w-full h-full object-cover" />
                  <Paperclip v-else class="w-4 h-4 text-gray-400" />
                </div>
                <div class="truncate">
                  <p class="text-xs font-medium text-gray-200 truncate">{{ receiptFile?.name }}</p>
                  <p class="text-[10px] text-gray-500">{{ (receiptFile?.size / 1024).toFixed(1) }} KB</p>
                </div>
              </div>
              <button type="button" @click="removeReceipt" class="p-1.5 text-gray-500 hover:text-red-400 transition-colors rounded-md hover:bg-gray-900">
                <Trash2 class="w-4 h-4" />
              </button>
            </div>
          </div>

          <div class="flex gap-2 justify-end pt-2 border-t border-gray-800">
            <button type="button" @click="closeServiceModal" class="px-4 py-2 text-xs text-gray-400 hover:text-gray-200 transition-colors">Cancel</button>
            <button type="submit" class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-xs font-bold text-white rounded-lg transition-colors">Save Log</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { 
  Wrench, 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Paperclip, 
  Calendar, 
  Gauge, 
  User, 
  X 
} from 'lucide-vue-next'

// Simulated component prop parameter passing reference context
const fleetUnit = ref({ plateNumber: 'KMD 432X' })

// Component Visibility and Search filter states 
const showServiceModal = ref(false)
const searchQuery = ref('')
const filterType = ref('')

// Form State Fields directly structured around the ServiceRecord entity model rules
const defaultFormValues = () => ({
  serviceType: 'Maintenance',
  description: '',
  mileageAtService: null,
  cost: null,
  serviceDate: new Date().toISOString().split('T')[0],
  mechanicName: ''
})
const newService = ref(defaultFormValues())

// Receipt Attachment state parameters
const receiptFile = ref(null)
const receiptPreview = ref(null)

// Seeded local fallback mock data structures modified to match schema definitions
const services = ref([
  { id: 1, serviceType: 'Maintenance', serviceDate: '2026-05-20', description: 'Oil change and filter replacement', mechanicName: 'John Doe', mileageAtService: 12500, cost: 2500, receiptUrl: null },
  { id: 2, serviceType: 'Repair', serviceDate: '2026-04-10', description: 'Rear tyre puncture repair', mechanicName: 'Jane Smith', mileageAtService: 11800, cost: 800, receiptUrl: null }
])

/* ─── Metrics Computed State ────────────────────────────────────────── */
const totalServiceCost = computed(() => {
  return services.value.reduce((acc, current) => acc + (current.cost || 0), 0)
})

const latestMileage = computed(() => {
  if (services.value.length === 0) return 0
  return Math.max(...services.value.map(s => s.mileageAtService || 0))
})

/* ─── Filtering Log logic Engine ─────────────────────────────────────── */
const filteredServices = computed(() => {
  return services.value.filter(log => {
    const matchesSearch = !searchQuery.value.trim() || 
      log.description.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      (log.mechanicName && log.mechanicName.toLowerCase().includes(searchQuery.value.toLowerCase()))
      
    const matchesType = !filterType.value || log.serviceType === filterType.value
    
    return matchesSearch && matchesType
  })
})

/* ─── File Handling Methods ─────────────────────────────────────────── */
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

/* ─── Style Theme Helper Badge Dynamic Methods ───────────────────────── */
const getBadgeClass = (type) => {
  switch (type) {
    case 'Maintenance': return 'bg-teal-500/10 border-teal-500/20 text-teal-400'
    case 'Repair': return 'bg-amber-500/10 border-amber-500/20 text-amber-400'
    case 'Overhaul': return 'bg-purple-500/10 border-purple-500/20 text-purple-400'
    case 'Inspection': return 'bg-blue-500/10 border-blue-500/20 text-blue-400'
    default: return 'bg-gray-500/10 border-gray-500/20 text-gray-400'
  }
}

const getBadgeDotClass = (type) => {
  switch (type) {
    case 'Maintenance': return 'bg-teal-500 border-gray-900'
    case 'Repair': return 'bg-amber-500 border-gray-900'
    case 'Overhaul': return 'bg-purple-500 border-gray-900'
    case 'Inspection': return 'bg-blue-500 border-gray-900'
    default: return 'bg-gray-500 border-gray-900'
  }
}

/* ─── Submit Action handlers ────────────────────────────────────────── */
const closeServiceModal = () => {
  showServiceModal.value = false
  newService.value = defaultFormValues()
  removeReceipt()
}

const submitService = async () => {
  try {
    // Note: If uploading actual files, the Firebase Storage upload sequence for 
    // receiptFile should occur here first before running the mutation, yield string URL.
    const mockReceiptUrlResult = receiptPreview.value

    const recordPayload = {
      id: Date.now(), // Local listing key
      serviceType: newService.value.serviceType,
      description: newService.value.description.trim(),
      mileageAtService: Number(newService.value.mileageAtService) || 0,
      cost: Number(newService.value.cost) || 0,
      serviceDate: newService.value.serviceDate,
      mechanicName: newService.value.mechanicName.trim() || 'General Workshop',
      receiptUrl: mockReceiptUrlResult
    }

    // In local execution, append to array. 
    // When executing live SDK operations, swap with generated mutation:
    // await createServiceRecord({ rickshawPlateNumber: fleetUnit.value.plateNumber, ... })
    services.value.unshift(recordPayload)
    
    closeServiceModal()
  } catch (err) {
    console.error('Failed to log service record data connection entry:', err)
  }
}
</script>