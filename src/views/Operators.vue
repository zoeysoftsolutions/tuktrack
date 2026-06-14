<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-12 p-3 sm:p-6 text-gray-200 antialiased font-sans">

    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-100 tracking-tight">Operator Directory</h1>
        <p class="text-sm text-gray-400 mt-1">Manage fleet drivers, certifications, and onboarding status.</p>
      </div>
      <button
        @click="openOperatorDialog()"
        class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold uppercase tracking-wide text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 transition-colors shadow-sm shadow-teal-500/20"
      >
        <UserPlus class="w-4 h-4" />
        Onboard Driver
      </button>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-sm">
      <div class="p-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-4">
        <div class="relative flex-1 max-w-md">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by name, license, or phone..."
            class="w-full bg-gray-950 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-teal-500 transition-colors"
          />
        </div>
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left text-sm whitespace-nowrap">
          <thead class="bg-gray-950/50 text-xs uppercase text-gray-500 font-bold tracking-wider border-b border-gray-800">
            <tr>
              <th class="px-6 py-4">Operator</th>
              <th class="px-6 py-4">Contact</th>
              <th class="px-6 py-4">License No.</th>
              <th class="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800">
            <tr v-if="loading" class="animate-pulse">
              <td colspan="4" class="px-6 py-8 text-center text-gray-500">Loading directory...</td>
            </tr>
            <tr v-else-if="filteredOperators.length === 0">
              <td colspan="4" class="px-6 py-8 text-center text-gray-500">No operators found matching your criteria.</td>
            </tr>
            <tr v-else v-for="op in filteredOperators" :key="op.id" class="hover:bg-gray-800/30 transition-colors group">
              <td class="px-6 py-3">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center shrink-0 overflow-hidden shadow-inner">
                    <img v-if="op.avatarUrl" :src="op.avatarUrl" class="w-full h-full object-cover" />
                    <UserRound v-else class="w-5 h-5 text-teal-500" />
                  </div>
                  <div>
                    <router-link :to="`/operators/${op.id}`" class="font-bold text-gray-200 hover:text-teal-400 transition-colors block">
                      {{ op.name }}
                    </router-link>
                    <span class="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Driver ID: {{ op.operatorId?.split('-')[0] || 'N/A' }}</span>
                  </div>
                </div>
              </td>
              <td class="px-6 py-3 font-mono text-gray-400 text-xs">{{ op.phoneNumber || 'Unlisted' }}</td>
              <td class="px-6 py-3 font-mono text-gray-300">{{ op.licenseNumber || '—' }}</td>
              <td class="px-6 py-3">
                <span :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border',
                  op.isActive ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'
                ]">
                  {{ op.isActive ? 'Active' : 'Suspended' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div class="bg-gray-900 border border-gray-800 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        <div class="flex justify-between items-center p-5 border-b border-gray-800 bg-gray-950/50 shrink-0">
          <h3 class="text-sm font-bold uppercase tracking-wider text-teal-400 flex items-center gap-2">
            <UserPlus class="w-4 h-4" />
            {{ driverForm.id ? 'Modify Operator Profile' : 'Onboard New Driver' }}
          </h3>
          <button @click="closeOperatorDialog" class="text-gray-500 hover:text-gray-300 transition-colors"><X class="w-5 h-5" /></button>
        </div>
        
        <form @submit.prevent="submitOperator" class="flex-1 overflow-y-auto p-5 sm:p-6">
          <div class="flex flex-col sm:flex-row gap-8">
            
            <div class="sm:w-1/3 flex flex-col items-center gap-4 sm:border-r border-gray-800 sm:pr-8">
              <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest block text-center">Profile Photo</span>
              
              <div class="relative group w-32 h-32 rounded-full border-2 border-gray-800 bg-gray-950 flex items-center justify-center overflow-hidden shadow-inner">
                <img v-if="avatarPreview" :src="avatarPreview" class="w-full h-full object-cover" />
                <UserRound v-else class="w-12 h-12 text-gray-700" />
                
                <label class="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-teal-400">
                  <Camera class="w-6 h-6 mb-1" />
                  <span class="text-[10px] font-bold uppercase tracking-wider">Change</span>
                  <input type="file" class="hidden" accept="image/*" @change="handleAvatarSelect" />
                </label>
              </div>
              
              <p class="text-[10px] text-gray-500 text-center leading-tight">
                Upload a clear, front-facing photo. Max size: 2MB.
              </p>
            </div>

            <div class="sm:w-2/3 space-y-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5 sm:col-span-2">
                  <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Full Legal Name</label>
                  <input type="text" v-model="driverForm.name" required class="field-input" placeholder="e.g. John Doe" />
                </div>
                <div class="space-y-1.5">
                  <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                  <input type="text" v-model="driverForm.phoneNumber" class="field-input font-mono" placeholder="e.g. 0712345678" />
                </div>
                <div class="space-y-1.5">
                  <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">License Number</label>
                  <input type="text" v-model="driverForm.licenseNumber" required class="field-input font-mono uppercase" />
                </div>
                <div class="space-y-1.5 sm:col-span-2">
                  <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">License Expiry Date</label>
                  <input type="date" v-model="driverForm.licenseExpiry" required class="field-input text-gray-300 font-mono" />
                </div>
              </div>

              <div class="space-y-1.5 pt-2 border-t border-gray-800/60 mt-4">
                <label class="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Scanned License Document</label>
                
                <label class="relative flex flex-col items-center justify-center w-full p-4 border-2 border-gray-800 border-dashed rounded-xl hover:border-teal-500/50 hover:bg-gray-800/30 transition cursor-pointer group">
                  <div class="flex flex-col items-center justify-center text-center space-y-2">
                    <UploadCloud class="w-6 h-6 text-gray-500 group-hover:text-teal-400 transition-colors" />
                    <div v-if="licenseFileName">
                      <p class="text-xs font-bold text-teal-400">{{ licenseFileName }}</p>
                      <p class="text-[10px] text-gray-500 mt-0.5">Click to replace file</p>
                    </div>
                    <div v-else>
                      <p class="text-xs font-medium text-gray-400"><span class="text-teal-400 font-bold">Click to upload</span> or drag and drop</p>
                      <p class="text-[10px] text-gray-500 mt-1">PDF, JPG, or PNG (Max. 5MB)</p>
                    </div>
                  </div>
                  <input type="file" class="hidden" accept=".pdf,image/jpeg,image/png" @change="handleLicenseSelect" />
                </label>
              </div>
              
            </div>
          </div>
        </form>

        <div class="flex justify-end gap-3 p-5 border-t border-gray-800 bg-gray-950/50 shrink-0">
          <button type="button" @click="closeOperatorDialog" class="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white transition">Cancel</button>
          <button @click="submitOperator" :disabled="isSubmitting" class="flex items-center gap-2 px-6 py-2 text-xs font-bold text-gray-900 bg-teal-500 hover:bg-teal-400 rounded-lg transition disabled:opacity-50">
            <Loader2 v-if="isSubmitting" class="w-3.5 h-3.5 animate-spin" />
            {{ isSubmitting ? 'Processing Uploads...' : (driverForm.id ? 'Save Changes' : 'Complete Onboarding') }}
          </button>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search, UserRound, X, UserPlus, Camera, UploadCloud, Loader2 } from 'lucide-vue-next'

// Assume these imports map to your actual GraphQL/DataConnect generated functions
import { listAllOperators, createOperator, updateOperator } from '../generated/dataconnect'
// Import your utility to handle the physical file uploads to Firebase Storage
// import { uploadFileToStorage } from '../utils/fileUtil' 

const loading = ref(true)
const operatorsList = ref([])
const searchQuery = ref('')

const isModalOpen = ref(false)
const isSubmitting = ref(false)

// Form & File State
const driverForm = ref({
  id: null,
  name: '',
  licenseNumber: '',
  licenseExpiry: '',
  phoneNumber: '',
  avatarUrl: '',
  licenseDocumentUrl: ''
})

const avatarFile = ref(null)
const avatarPreview = ref(null)
const licenseFile = ref(null)
const licenseFileName = ref('')

const filteredOperators = computed(() => {
  if (!searchQuery.value) return operatorsList.value
  const q = searchQuery.value.toLowerCase()
  return operatorsList.value.filter(op => 
    op.name.toLowerCase().includes(q) || 
    (op.licenseNumber && op.licenseNumber.toLowerCase().includes(q)) ||
    (op.phoneNumber && op.phoneNumber.includes(q))
  )
})

const fetchOperators = async () => {
  loading.value = true
  try {
    const res = await listAllOperators()
    operatorsList.value = res.data?.operators || []
  } catch (err) {
    console.error('Failed to fetch operators', err)
  } finally {
    loading.value = false
  }
}

/* ─── UI File Handling Methods ──────────────────────────────────────── */

const handleAvatarSelect = (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  avatarFile.value = file
  // Generate a local blob URL for immediate UI preview
  if (avatarPreview.value) URL.revokeObjectURL(avatarPreview.value)
  avatarPreview.value = URL.createObjectURL(file)
}

const handleLicenseSelect = (event) => {
  const file = event.target.files[0]
  if (!file) return
  
  licenseFile.value = file
  licenseFileName.value = file.name
}

/* ─── Modal Lifecycle Methods ───────────────────────────────────────── */

const openOperatorDialog = (op = null) => {
  // Reset file states
  avatarFile.value = null
  avatarPreview.value = null
  licenseFile.value = null
  licenseFileName.value = ''

  if (op) {
    driverForm.value = { ...op }
    if (op.avatarUrl) avatarPreview.value = op.avatarUrl
    if (op.licenseDocumentUrl) licenseFileName.value = 'Existing Document Attached'
  } else {
    driverForm.value = { 
      id: null, name: '', licenseNumber: '', licenseExpiry: '', 
      phoneNumber: '', avatarUrl: '', licenseDocumentUrl: '' 
    }
  }
  isModalOpen.value = true
}

const closeOperatorDialog = () => {
  isModalOpen.value = false
  if (avatarPreview.value && !driverForm.value.avatarUrl) {
    URL.revokeObjectURL(avatarPreview.value)
  }
}

/* ─── Submit Action ─────────────────────────────────────────────────── */

const submitOperator = async () => {
  if (!driverForm.value.name || !driverForm.value.licenseNumber || !driverForm.value.licenseExpiry) {
    alert("Please fill out all required legal fields.")
    return
  }

  isSubmitting.value = true
  try {
    // 1. Handle File Uploads via fileUtil.js (Pseudo-code hook)
    /* if (avatarFile.value) {
      const avatarUrl = await uploadFileToStorage(avatarFile.value, `avatars/${Date.now()}_${avatarFile.value.name}`)
      driverForm.value.avatarUrl = avatarUrl
    }
    if (licenseFile.value) {
      const docUrl = await uploadFileToStorage(licenseFile.value, `licenses/${Date.now()}_${licenseFile.value.name}`)
      driverForm.value.licenseDocumentUrl = docUrl
    }
    */

    // 2. Submit to Database
    if (driverForm.value.id) {
      await updateOperator({
        id: driverForm.value.id,
        name: driverForm.value.name.trim(),
        phoneNumber: driverForm.value.phoneNumber.trim() || null,
        licenseNumber: driverForm.value.licenseNumber.trim().toUpperCase(),
        licenseExpiry: driverForm.value.licenseExpiry
        // Add avatarUrl and licenseDocumentUrl if update mutation supports modifying them here
      })
      alert(`${driverForm.value.name}'s profile updated.`)
    } else {
      await createOperator({
        operatorId: crypto.randomUUID(),
        name: driverForm.value.name.trim(),
        licenseNumber: driverForm.value.licenseNumber.trim().toUpperCase(),
        licenseExpiry: driverForm.value.licenseExpiry,
        phoneNumber: driverForm.value.phoneNumber.trim() || null,
        avatarUrl: driverForm.value.avatarUrl || null,
        licenseDocumentUrl: driverForm.value.licenseDocumentUrl || null
      })
      alert(`${driverForm.value.name} onboarded successfully.`)
    }
    await fetchOperators()
    closeOperatorDialog()
  } catch (err) {
    console.error('Save failed:', err)
    alert('Processing fault encountered while saving data.')
  } finally {
    isSubmitting.value = false
  }
}

onMounted(() => {
  fetchOperators()
})
</script>

<style scoped>
.field-input {
  width: 100%;
  background-color: #111827; /* bg-gray-900 */
  border: 1px solid #1f2937; /* border-gray-800 */
  border-radius: 0.5rem;
  color: #f3f4f6; /* text-gray-100 */
  font-size: 0.875rem;
  padding: 0.5rem 0.75rem;
  outline: none;
  transition: all 0.2s ease-in-out;
}
.field-input:focus {
  border-color: #14b8a6; /* teal-500 */
  box-shadow: 0 0 0 1px rgba(20, 184, 166, 0.2);
}
</style>