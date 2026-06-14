<template>
  <div class="flex flex-col gap-4 font-sans text-gray-100 bg-gray-950 min-h-screen p-6">
    
    <div class="shrink-0">
      <button 
        type="button" 
        class="px-3 py-1.5 bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white font-medium text-xs rounded-lg border border-gray-800 transition duration-150 flex items-center gap-1.5"
        @click="router.push('/rickshaws')"
      >
        ⬅ Back to Fleet Ledger
      </button>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6">
      <div class="relative flex items-center justify-between w-full max-w-3xl mx-auto">
        <div class="absolute top-4 left-0 right-0 h-1 bg-gray-800 rounded-full z-0"></div>
        <div 
          class="absolute top-4 left-0 h-1 bg-teal-500 rounded-full z-0 transition-all duration-300 ease-out" 
          :style="{ width: progressFillWidth }"
        ></div>
        
        <div class="relative z-10 flex flex-col items-center">
          <div 
            class="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-200"
            :class="currentStep === 1 
              ? 'bg-teal-500/10 text-teal-400 border-teal-500 shadow-sm shadow-teal-500/20 scale-105' 
              : (currentStep > 1 ? 'bg-teal-600 text-white border-teal-600' : 'bg-gray-950 text-gray-500 border-gray-800')"
          >
            1
          </div>
          <span 
            class="text-[11px] font-semibold mt-2 transition-colors duration-200"
            :class="currentStep >= 1 ? 'text-teal-400' : 'text-gray-500'"
          >
            Identification
          </span>
        </div>

        <div class="relative z-10 flex flex-col items-center">
          <div 
            class="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-200"
            :class="currentStep === 2 
              ? 'bg-teal-500/10 text-teal-400 border-teal-500 shadow-sm shadow-teal-500/20 scale-105' 
              : (currentStep > 2 ? 'bg-teal-600 text-white border-teal-600' : 'bg-gray-950 text-gray-500 border-gray-800')"
          >
            2
          </div>
          <span 
            class="text-[11px] font-semibold mt-2 transition-colors duration-200"
            :class="currentStep >= 2 ? 'text-teal-400' : 'text-gray-500'"
          >
            Purchase Details
          </span>
        </div>

        <div class="relative z-10 flex flex-col items-center">
          <div 
            class="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-200"
            :class="currentStep === 3 
              ? 'bg-teal-500/10 text-teal-400 border-teal-500 shadow-sm shadow-teal-500/20 scale-105' 
              : 'bg-gray-950 text-gray-500 border-gray-800'"
          >
            3
          </div>
          <span 
            class="text-[11px] font-semibold mt-2 transition-colors duration-200"
            :class="currentStep === 3 ? 'text-teal-400' : 'text-gray-500'"
          >
            Insurance Policy
          </span>
        </div>
      </div>
    </div>

    <div v-if="submissionError" class="bg-red-500/10 text-red-400 border border-red-500/20 p-4 rounded-xl text-sm font-medium flex items-center gap-2">
      ⚠️ <strong>Database Commit Error:</strong> {{ submissionError }}
    </div>

    <form @submit.prevent="handleFormSubmit" class="w-full">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        <div class="lg:col-span-1">
          <div class="bg-gray-900 border border-gray-800 rounded-xl p-5 lg:sticky lg:top-6">
            <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider mb-4">Asset Media Upload</h3>
            
            <div 
              class="border-2 border-dashed rounded-xl p-6 text-center bg-gray-950 cursor-pointer min-h-[260px] flex flex-col justify-center items-center group relative overflow-hidden transition duration-200"
              :class="isDragging ? 'border-teal-500 bg-teal-950/10' : 'border-gray-800 hover:border-gray-700'"
              @dragover.prevent="isDragging = true"
              @dragenter.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="handleDrop"
              @click="triggerFileInput"
            >
              <input 
                type="file" 
                ref="fileInputRef"
                class="hidden" 
                accept="image/*"
                @change="handleFileChange"
              />
              
              <div v-if="form.imageUrl" class="w-full relative flex justify-center items-center">
                <img :src="form.imageUrl" alt="Realtime upload file rendering viewport" class="max-w-full max-h-[220px] rounded-lg object-cover" />
                <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs font-semibold text-white transition-opacity duration-200 rounded-lg">
                  <span>🔄 Click or Drop to Replace Asset Image</span>
                </div>
              </div>
              
              <div v-else class="flex flex-col items-center text-gray-500">
                <span class="text-4xl block mb-3">🛺</span>
                <p class="text-xs font-semibold text-gray-300 mb-1"><strong>Click to select</strong> or drag and drop image file</p>
                <p class="text-[10px] text-gray-500">Supports PNG, JPG, or WEBP up to 5MB</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="lg:col-span-2 flex flex-col gap-4">
          
          <div v-if="currentStep === 1" class="bg-gray-900 border border-gray-800 rounded-xl p-5 animate-[fadeIn_0.18s_ease-out_forwards] min-h-[330px]">
            <h3 class="text-sm font-bold text-teal-400 uppercase tracking-wider mb-4">1. Structural Fleet Identification</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Plate Registration Number</label>
                <input 
                  type="text" 
                  v-model="form.plateNumber" 
                  placeholder="e.g. KTRA-101A" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500 uppercase" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Chassis Serial Number</label>
                <input 
                  type="text" 
                  v-model="form.chassisNumber" 
                  placeholder="Alphanumeric code" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Vehicle Model</label>
                <input 
                  type="text" 
                  v-model="form.model" 
                  placeholder="e.g. Bajaj RE 205, TVS King" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Exterior Color</label>
                <input 
                  type="text" 
                  v-model="form.color" 
                  placeholder="e.g. Yellow, Green, Red" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Logbook Registry Reference</label>
                <input 
                  type="text" 
                  v-model="form.logbookNumber" 
                  placeholder="e.g. LGB-8839201X" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Initial Fleet Status</label>
                <div class="relative">
                  <select 
                    v-model="form.status"
                    class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition cursor-pointer appearance-none pr-8 bg-[url('data:image/svg+xml,%3Csvg_xmlns=%22http://www.w3.org/2000/svg%22_width=%2210%22_height=%226%22%3E%3Cpath_d=%22M0_0l5_6_5-6z%22_fill=%22%239ca3af%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_10px_center]"
                  >
                    <option value="Active">Active / Dispatch Ready</option>
                    <option value="Maintenance">Under Workshop Maintenance</option>
                    <option value="Inactive">Inactive / Suspended</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div v-else-if="currentStep === 2" class="bg-gray-900 border border-gray-800 rounded-xl p-5 animate-[fadeIn_0.18s_ease-out_forwards] min-h-[330px]">
            <h3 class="text-sm font-bold text-teal-400 uppercase tracking-wider mb-4">2. Procurement & Purchase Information</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Vendor / Seller Name</label>
                <input 
                  type="text" 
                  v-model="form.purchase.sellerName" 
                  placeholder="e.g. Car & General Ltd" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Vendor Phone / Contact</label>
                <input 
                  type="tel" 
                  v-model="form.purchase.sellerContact" 
                  placeholder="e.g. 0712345678" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Acquisition Cost (KES)</label>
                <input 
                  type="number" 
                  v-model.number="form.purchase.cost" 
                  placeholder="Total payment price" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Asset Condition Grading</label>
                <div class="relative">
                  <select 
                    v-model="form.purchase.condition" 
                    required
                    class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition cursor-pointer appearance-none pr-8 bg-[url('data:image/svg+xml,%3Csvg_xmlns=%22http://www.w3.org/2000/svg%22_width=%2210%22_height=%226%22%3E%3Cpath_d=%22M0_0l5_6_5-6z%22_fill=%22%239ca3af%22/%3E%3C/svg%3E')] bg-no-repeat bg-[right_10px_center]"
                  >
                    <option value="New">Brand New Unit</option>
                    <option value="Second Hand">Locally Used / Second Hand</option>
                  </select>
                </div>
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold text-gray-400 tracking-wide">Upload Purchase Receipt Reference / Invoice Document</label>
              <div class="flex items-center gap-4 mt-1">
                <input 
                  type="file" 
                  accept="image/*,.pdf" 
                  @change="handleReceiptFileChange" 
                  class="hidden" 
                  id="receipt-upload-node" 
                />
                <label 
                  for="receipt-upload-node" 
                  class="inline-block px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-200 text-xs font-semibold cursor-pointer transition"
                >
                  📁 {{ form.purchase.receiptUrl ? 'Replace Uploaded Document File' : 'Choose Receipt Image / PDF Document...' }}
                </label>
                <span v-if="form.purchase.receiptUrl" class="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-1 rounded-md text-xs font-bold tracking-wide">
                  ✓ Embedded Ready
                </span>
              </div>
            </div>
          </div>

          <div v-else-if="currentStep === 3" class="bg-gray-900 border border-gray-800 rounded-xl p-5 animate-[fadeIn_0.18s_ease-out_forwards] min-h-[330px]">
            <h3 class="text-sm font-bold text-teal-400 uppercase tracking-wider mb-4">3. Initial Protection Underwriting Policy</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Underwriter Corporation</label>
                <input 
                  type="text" 
                  v-model="form.insurance.policyProvider" 
                  placeholder="e.g. Britam, APA, CIC" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Policy Bond Number</label>
                <input 
                  type="text" 
                  v-model="form.insurance.policyNumber" 
                  placeholder="e.g. POL-99201" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-500" 
                  required 
                />
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Commencement Inception Date</label>
                <input 
                  type="date" 
                  v-model="form.insurance.startDate" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition colors-[scheme-dark]"
                  required 
                />
              </div>
              <div class="flex flex-col gap-1.5">
                <label class="text-xs font-semibold text-gray-400 tracking-wide">Maturity Expiry Date</label>
                <input 
                  type="date" 
                  v-model="form.insurance.expiryDate" 
                  class="w-full bg-gray-950 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition colors-[scheme-dark]"
                  required 
                />
              </div>
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-xs font-semibold text-gray-400 tracking-wide">Upload Digital Policy Certificate File</label>
              <div class="flex items-center gap-4 mt-1">
                <input 
                  type="file" 
                  accept="image/*,.pdf" 
                  @change="handleInsuranceFileChange" 
                  class="hidden" 
                  id="policy-upload-node" 
                />
                <label 
                  for="policy-upload-node" 
                  class="inline-block px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-200 text-xs font-semibold cursor-pointer transition"
                >
                  📁 {{ form.insurance.policyDocumentUrl ? 'Replace Uploaded Policy File' : 'Choose Policy Certificate Image / PDF Document...' }}
                </label>
                <span v-if="form.insurance.policyDocumentUrl" class="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-1 rounded-md text-xs font-bold tracking-wide">
                  ✓ Embedded Ready
                </span>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between mt-2">
            <button 
              type="button" 
              class="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-xs rounded-lg border border-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed" 
              :disabled="currentStep === 1 || isSubmitting"
              @click="prevStep"
            >
              ← Previous Step
            </button>
            
            <button 
              v-if="currentStep < 3" 
              type="button" 
              class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs rounded-lg shadow transition" 
              @click="nextStep"
            >
              Continue Next →
            </button>
            
            <button 
              v-else 
              type="submit" 
              class="px-5 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-bold text-xs rounded-lg shadow-md transition disabled:opacity-50"
              :disabled="isSubmitting"
            >
              {{ isSubmitting ? 'Saving to Postgres...' : 'Commit Asset to Database' }}
            </button>
          </div>
        </div>

      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { createRickshaw } from '../generated/dataconnect'

const router = useRouter()

const currentStep = ref(1)
const isSubmitting = ref(false)
const submissionError = ref(null)

const isDragging = ref(false)
const fileInputRef = ref(null)

const form = ref({
  plateNumber: '',
  chassisNumber: '',
  model: '',
  color: '',
  logbookNumber: '',
  status: 'Active',
  imageUrl: '', 
  purchase: {
    sellerName: '',
    sellerContact: '',
    cost: null,
    condition: 'New',
    receiptUrl: ''
  },
  insurance: {
    policyProvider: '',
    policyNumber: '',
    startDate: '',
    expiryDate: '',
    policyDocumentUrl: ''
  }
})

/* ─── LINEAR PROGRESS INTERACTION ENGINE CALCULATORS ───────────────── */
const progressFillWidth = computed(() => {
  if (currentStep.value === 1) return '0%'
  if (currentStep.value === 2) return '50%'
  return '100%'
})

const nextStep = () => {
  if (currentStep.value < 3) currentStep.value++
}

const prevStep = () => {
  if (currentStep.value > 1) currentStep.value--
}

/* ─── FILE TO BASE64 CONVERTERS ────────────────────────────────────── */
const handleReceiptFileChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (event) => {
    form.value.purchase.receiptUrl = event.target.result
  }
  reader.readAsDataURL(file)
}

const handleInsuranceFileChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  const reader = new FileReader()
  reader.onload = (event) => {
    form.value.insurance.policyDocumentUrl = event.target.result
  }
  reader.readAsDataURL(file)
}

/* ─── SIDEBAR DRAG-DROP ────────────────────────────────────────────── */
const triggerFileInput = () => {
  fileInputRef.value?.click()
}

const processUploadedFile = (file) => {
  if (!file || !file.type.startsWith('image/')) {
    alert('Invalid File: Image asset files only.')
    return
  }
  const reader = new FileReader()
  reader.onload = (e) => {
    form.value.imageUrl = e.target.result
  }
  reader.readAsDataURL(file)
}

const handleFileChange = (e) => {
  const file = e.target.files[0]
  processUploadedFile(file)
}

const handleDrop = (e) => {
  isDragging.value = false
  const file = e.dataTransfer.files[0]
  processUploadedFile(file)
}

/* ─── POSTGRES CONNECT ENGINE MUTATION ──────────────────────────────── */
const handleFormSubmit = async () => {
  isSubmitting.value = true
  submissionError.value = null

  try {
    const assetPayload = {
      plateNumber: form.value.plateNumber.toUpperCase().trim(),
      chassisNumber: form.value.chassisNumber.trim(),
      model: form.value.model.trim(),
      color: form.value.color.trim(),
      status: form.value.status,
      imageUrl: form.value.imageUrl || null,
      
      insurance: {
        policyProvider: form.value.insurance.policyProvider.trim(),
        policyNumber: form.value.insurance.policyNumber.trim(),
        startDate: form.value.insurance.startDate, 
        expiryDate: form.value.insurance.expiryDate, 
        policyDocumentUrl: form.value.insurance.policyDocumentUrl || null
      }
    }

    await createRickshaw(assetPayload)
    router.push('/rickshaws')
  } catch (err) {
    console.error('Postgres execution write violation:', err)
    submissionError.value = err.message || 'Database write error encountered.'
  } finally {
    isSubmitting.value = false
  }
}
</script>