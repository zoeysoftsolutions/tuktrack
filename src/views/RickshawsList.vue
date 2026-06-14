<template>
  <div class="space-y-6 max-w-7xl mx-auto pb-12">

    <!-- ── Page header ── -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-100 tracking-tight">Fleet Assets</h1>
        <p class="text-sm text-gray-400 mt-1">Track vehicle health, assignments, and upcoming service schedules.</p>
      </div>
      <button
        @click="openModal"
        class="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-900 bg-teal-500 rounded-lg hover:bg-teal-400 transition-colors shadow-sm shadow-teal-500/20"
      >
        <Plus class="w-4 h-4" />
        Register Unit
      </button>
    </div>

    <!-- ── Table card ── -->
    <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">

      <!-- Toolbar: search left, filters right -->
      <div class="p-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-3">

        <div class="relative w-full sm:max-w-xs">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            v-model="searchQuery"
            placeholder="Search by plate number…"
            class="w-full pl-9 pr-4 py-2 bg-gray-950 border border-gray-800 rounded-lg text-sm text-gray-200 placeholder-gray-600 focus:border-teal-500/60 outline-none transition-colors"
          />
        </div>

        <div class="flex items-center gap-1.5">
          <button
            v-for="f in statusFilters"
            :key="f.value"
            @click="statusFilter = f.value"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
            :class="statusFilter === f.value
              ? 'bg-teal-500/10 text-teal-400 border border-teal-500/30'
              : 'text-gray-500 hover:text-gray-300 border border-transparent hover:border-gray-700'"
          >{{ f.label }}</button>
        </div>

      </div>

      <!-- Loading -->
      <div v-if="loading" class="p-12 flex flex-col justify-center items-center gap-3">
        <Loader2 class="w-6 h-6 text-teal-500 animate-spin" />
        <span class="text-sm text-gray-400">Loading fleet assets…</span>
      </div>

      <!-- Table -->
      <div v-else-if="filteredRickshaws.length > 0" class="overflow-x-auto">
        <table class="w-full text-left whitespace-nowrap">
          <thead class="bg-gray-950/50 border-b border-gray-800">
            <tr>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Plate Unit</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Model / Color</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Operator</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Underwriter</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Expiry</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Next Service</th>
              <th class="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60">
            <tr
              v-for="tuk in filteredRickshaws"
              :key="tuk.plateNumber"
              class="hover:bg-gray-800/30 transition-colors"
            >
              <!-- Plate -->
              <td class="px-6 py-4">
                <router-link
                  :to="`/rickshaws/${tuk.plateNumber}`"
                  class="font-mono text-sm font-bold text-teal-400 hover:text-teal-300 tracking-wide transition-colors hover:underline"
                >{{ tuk.plateNumber }}</router-link>
              </td>

              <!-- Model / Color -->
              <td class="px-6 py-4">
                <span class="block text-sm text-gray-200 font-medium">{{ tuk.model || '—' }}</span>
                <span class="block text-xs text-gray-500 mt-0.5">{{ tuk.color || '' }}</span>
              </td>

              <!-- Operator -->
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <span
                    class="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    :class="getActiveDriverName(tuk) !== 'Unassigned'
                      ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50'
                      : 'bg-gray-600'"
                  ></span>
                  <span class="text-sm text-gray-400">{{ getActiveDriverName(tuk) }}</span>
                </div>
              </td>

              <!-- Underwriter -->
              <td class="px-6 py-4">
                <span class="block text-sm text-gray-300 font-medium">{{ tuk.insuranceCompany || 'No underwriter' }}</span>
                <span v-if="tuk.insurancePolicy" class="block text-[11px] font-mono text-gray-500 mt-0.5">{{ tuk.insurancePolicy }}</span>
              </td>

              <!-- Expiry -->
              <td class="px-6 py-4">
                <template v-if="tuk.insuranceExpiry">
                  <span class="block text-sm text-gray-400">{{ formatDate(tuk.insuranceExpiry) }}</span>
                  <span
                    class="inline-block mt-1 px-1.5 py-px rounded text-[10px] font-bold uppercase tracking-wider border"
                    :class="insuranceBadgeClass(tuk.insuranceExpiry)"
                  >{{ insuranceBadgeLabel(tuk.insuranceExpiry) }}</span>
                </template>
                <span v-else class="text-sm text-gray-600">—</span>
              </td>

              <!-- Next service -->
              <td class="px-6 py-4">
                <span class="block text-sm text-gray-400">{{ calculateNextServiceDate(tuk) }}</span>
                <span v-if="isServiceOverdue(tuk)" class="block text-[10px] font-bold uppercase tracking-wide text-red-400 mt-0.5">Overdue</span>
              </td>

              <!-- Status -->
              <td class="px-6 py-4">
                <span
                  class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border"
                  :class="{
                    'bg-emerald-500/10 text-emerald-400 border-emerald-500/20': (tuk.status ?? 'Active') === 'Active',
                    'bg-amber-500/10 text-amber-400 border-amber-500/20':       tuk.status === 'Maintenance',
                    'bg-gray-500/10 text-gray-400 border-gray-500/20':          tuk.status === 'Inactive',
                  }"
                >{{ tuk.status || 'Active' }}</span>
              </td>

            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty -->
      <div v-else class="p-16 text-center flex flex-col items-center gap-2">
        <span class="text-5xl">🛺</span>
        <h3 class="text-gray-300 font-medium mt-1">No fleet units found</h3>
        <p class="text-sm text-gray-500">
          {{ searchQuery || statusFilter !== 'all'
              ? 'Try adjusting your search or filter.'
              : 'Register your first rickshaw to get started.' }}
        </p>
      </div>

    </div>

    <!-- ═══════════════════════════════════════════════════ MODAL ═══ -->
    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isModalOpen"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 sm:p-6"
        @mousedown.self="closeModal"
      >
        <div class="bg-gray-950 border border-gray-800 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">

          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-gray-800 shrink-0">
            <div>
              <h2 class="text-lg font-bold text-gray-100">Register Fleet Unit</h2>
              <p class="text-xs text-gray-500 mt-0.5">Complete all three steps to commit the asset to the database.</p>
            </div>
            <button @click="closeModal" class="text-gray-500 hover:text-gray-300 bg-gray-900 rounded-md p-1.5 transition-colors">
              <X class="w-4 h-4" />
            </button>
          </div>

          <!-- Stepper -->
          <div class="px-6 py-5 border-b border-gray-800 bg-gray-900/60 shrink-0">
            <div class="relative flex items-center justify-between w-full max-w-sm mx-auto">
              <div class="absolute top-4 left-0 right-0 h-0.5 bg-gray-800 rounded-full z-0"></div>
              <div
                class="absolute top-4 left-0 h-0.5 bg-teal-500 rounded-full z-0 transition-all duration-300 ease-out"
                :style="{ width: progressFillWidth }"
              ></div>
              <div v-for="step in steps" :key="step.num" class="relative z-10 flex flex-col items-center">
                <div
                  class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border transition-all duration-200"
                  :class="currentStep === step.num
                    ? 'bg-teal-500/10 text-teal-400 border-teal-500 shadow-sm shadow-teal-500/20 scale-105'
                    : currentStep > step.num
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-gray-950 text-gray-500 border-gray-800'"
                >
                  <CheckIcon v-if="currentStep > step.num" class="w-3.5 h-3.5" />
                  <span v-else>{{ step.num }}</span>
                </div>
                <span
                  class="text-[10px] font-semibold mt-1.5 whitespace-nowrap transition-colors duration-200"
                  :class="currentStep >= step.num ? 'text-teal-400' : 'text-gray-500'"
                >{{ step.label }}</span>
              </div>
            </div>
          </div>

          <!-- Body -->
          <div class="flex flex-col md:flex-row flex-1 overflow-hidden min-h-0">

            <!-- Image sidebar -->
            <div class="md:w-72 shrink-0 bg-gray-900 border-b md:border-b-0 md:border-r border-gray-800 p-5 flex flex-col gap-4">
              <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider">Asset Media</h3>
              <div
                class="flex-1 min-h-[220px] border-2 border-dashed rounded-xl text-center bg-gray-950 cursor-pointer flex flex-col justify-center items-center group relative overflow-hidden transition duration-200"
                :class="isDragging ? 'border-teal-500 bg-teal-950/10' : 'border-gray-800 hover:border-gray-700'"
                @dragover.prevent="isDragging = true"
                @dragenter.prevent="isDragging = true"
                @dragleave.prevent="isDragging = false"
                @drop.prevent="handleDrop"
                @click="triggerFileInput"
              >
                <input type="file" ref="fileInputRef" class="hidden" accept="image/*" @change="handleFileChange" />
                <div v-if="form.imageUrl" class="w-full h-full relative flex justify-center items-center p-2">
                  <img :src="form.imageUrl" alt="Asset preview" class="max-w-full max-h-[200px] rounded-lg object-cover" />
                  <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] font-semibold text-white transition-opacity duration-200 rounded-xl">
                    🔄 Click or Drop to Replace
                  </div>
                </div>
                <div v-else class="flex flex-col items-center text-gray-500 px-4">
                  <span class="text-4xl block mb-3">🛺</span>
                  <p class="text-xs font-semibold text-gray-300 mb-1">Click to select or drag & drop</p>
                  <p class="text-[10px] text-gray-500">PNG, JPG or WEBP · max 5MB</p>
                </div>
              </div>
            </div>

            <!-- Step forms -->
            <div class="flex-1 flex flex-col overflow-hidden min-w-0">
              <div class="flex-1 overflow-y-auto p-6">

                <!-- Step 1 -->
                <div v-if="currentStep === 1">
                  <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider mb-4">1. Structural Fleet Identification</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Plate Registration Number</label>
                      <input v-model="form.plateNumber" type="text" placeholder="e.g. KTRA-101A" class="field-input uppercase" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Chassis Serial Number</label>
                      <input v-model="form.chassisNumber" type="text" placeholder="Alphanumeric code" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Vehicle Model</label>
                      <input v-model="form.model" type="text" placeholder="e.g. Bajaj RE 205, TVS King" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Exterior Color</label>
                      <input v-model="form.color" type="text" placeholder="e.g. Yellow, Green, Red" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Logbook Registry Reference</label>
                      <input v-model="form.logbookNumber" type="text" placeholder="e.g. LGB-8839201X" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Initial Fleet Status</label>
                      <select v-model="form.status" class="field-input">
                        <option value="Active">Active / Dispatch Ready</option>
                        <option value="Maintenance">Under Workshop Maintenance</option>
                        <option value="Inactive">Inactive / Suspended</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Step 2 -->
                <div v-else-if="currentStep === 2">
                  <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider mb-4">2. Procurement & Purchase Information</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Vendor / Seller Name</label>
                      <input v-model="form.purchase.sellerName" type="text" placeholder="e.g. Car & General Ltd" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Vendor Phone / Contact</label>
                      <input v-model="form.purchase.sellerContact" type="tel" placeholder="e.g. 0712345678" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Acquisition Cost (KES)</label>
                      <input v-model.number="form.purchase.cost" type="number" placeholder="Total payment price" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Asset Condition</label>
                      <select v-model="form.purchase.condition" class="field-input">
                        <option value="New">Brand New Unit</option>
                        <option value="Second Hand">Locally Used / Second Hand</option>
                      </select>
                    </div>
                  </div>
                  <div class="flex flex-col gap-1.5 mt-4">
                    <label class="text-xs font-semibold text-gray-400 tracking-wide">Upload Purchase Receipt / Invoice</label>
                    <div class="flex items-center gap-3 mt-1">
                      <input type="file" accept="image/*,.pdf" @change="handleReceiptFileChange" class="hidden" id="modal-receipt-upload-node" />
                      <label for="modal-receipt-upload-node" class="inline-block px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-200 text-xs font-semibold cursor-pointer transition">
                        📁 {{ form.purchase.receiptUrl ? 'Replace Document' : 'Choose Receipt / PDF…' }}
                      </label>
                      <span v-if="form.purchase.receiptUrl" class="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-1 rounded-md text-xs font-bold tracking-wide">
                        ✓ Embedded Ready
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Step 3 -->
                <div v-else-if="currentStep === 3">
                  <h3 class="text-xs font-bold text-teal-400 uppercase tracking-wider mb-4">3. Initial Protection Underwriting Policy</h3>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Underwriter Corporation</label>
                      <input v-model="form.insurance.policyProvider" type="text" placeholder="e.g. Britam, APA, CIC" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Policy Bond Number</label>
                      <input v-model="form.insurance.policyNumber" type="text" placeholder="e.g. POL-99201" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Insurance Premium (KES)</label>
                      <input v-model.number="form.insurance.cost" type="number" placeholder="e.g. 15000" class="field-input" />
                    </div>
                    <div></div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Commencement Date</label>
                      <input v-model="form.insurance.startDate" type="date" class="field-input" />
                    </div>
                    <div class="flex flex-col gap-1.5">
                      <label class="text-xs font-semibold text-gray-400 tracking-wide">Maturity Expiry Date</label>
                      <input v-model="form.insurance.expiryDate" type="date" class="field-input" />
                    </div>
                  </div>
                  <div class="flex flex-col gap-1.5 mt-4">
                    <label class="text-xs font-semibold text-gray-400 tracking-wide">Upload Digital Policy Certificate</label>
                    <div class="flex items-center gap-3 mt-1">
                      <input type="file" accept="image/*,.pdf" @change="handleInsuranceFileChange" class="hidden" id="modal-policy-upload-node" />
                      <label for="modal-policy-upload-node" class="inline-block px-4 py-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 rounded-lg text-gray-200 text-xs font-semibold cursor-pointer transition">
                        📁 {{ form.insurance.policyDocumentUrl ? 'Replace Policy File' : 'Choose Certificate / PDF…' }}
                      </label>
                      <span v-if="form.insurance.policyDocumentUrl" class="bg-teal-500/10 text-teal-400 border border-teal-500/20 px-2.5 py-1 rounded-md text-xs font-bold tracking-wide">
                        ✓ Embedded Ready
                      </span>
                    </div>
                  </div>
                </div>

              </div>

              <!-- Footer nav -->
              <div class="px-6 py-4 border-t border-gray-800 bg-gray-950/60 flex items-center justify-between shrink-0">
                <button
                  type="button"
                  class="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold text-xs rounded-lg border border-gray-700 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  :disabled="currentStep === 1 || isSubmitting"
                  @click="prevStep"
                >← Previous Step</button>

                <div class="flex items-center gap-3">
                  <div class="flex items-center gap-1.5">
                    <span
                      v-for="s in 3" :key="s"
                      class="h-1.5 rounded-full transition-all duration-200"
                      :class="currentStep === s ? 'w-4 bg-teal-400' : 'w-1.5 bg-gray-700'"
                    ></span>
                  </div>
                  <button
                    v-if="currentStep < 3"
                    type="button"
                    class="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs rounded-lg transition"
                    @click="nextStep"
                  >Continue Next →</button>
                  <button
                    v-else
                    type="button"
                    class="px-5 py-2 bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    :disabled="isSubmitting"
                    @click="handleFormSubmit"
                  >
                    <Loader2 v-if="isSubmitting" class="w-3.5 h-3.5 animate-spin" />
                    {{ isSubmitting ? 'Saving to Database…' : 'Commit Asset to Database' }}
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </transition>

    <!-- ── Toast ── -->
    <transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="transform translate-y-4 opacity-0"
      enter-to-class="transform translate-y-0 opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="toast.show"
        class="fixed bottom-5 right-5 z-[100] max-w-sm w-full bg-gray-900 border shadow-2xl rounded-xl p-4 flex items-start gap-3"
        :class="toast.type === 'success' ? 'border-teal-500/30' : 'border-red-500/30'"
      >
        <CheckCircle2 v-if="toast.type === 'success'" class="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
        <AlertCircle v-else class="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
        <div class="flex-1">
          <h4 class="text-sm font-semibold text-gray-100">
            {{ toast.type === 'success' ? 'Transaction Complete' : 'Submission Failed' }}
          </h4>
          <p class="text-xs text-gray-400 mt-1 leading-relaxed">{{ toast.message }}</p>
        </div>
        <button @click="toast.show = false" class="text-gray-500 hover:text-gray-400 p-0.5 rounded transition">
          <X class="w-3.5 h-3.5" />
        </button>
      </div>
    </transition>

  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Plus, Search, Loader2, X, CheckIcon, CheckCircle2, AlertCircle } from 'lucide-vue-next'
import {
  listAllRickshaws,
  listRickshawsWithCurrentOperator,
  listAllInsuranceCovers,
  createRickshawWithDetails,
} from '../generated/dataconnect'

/* ─── Status filter options ─────────────────────────────────────────── */
const statusFilters = [
  { value: 'all',         label: 'All' },
  { value: 'Active',      label: 'Active' },
  { value: 'Maintenance', label: 'Maintenance' },
  { value: 'Inactive',    label: 'Inactive' },
]
const statusFilter = ref('all')

/* ─── Table state ───────────────────────────────────────────────────── */
const loading       = ref(true)
const rickshawsList = ref([])
const searchQuery   = ref('')

/* ─── Fetch + client-side merge ─────────────────────────────────────── */
// Parallel fetch of all three endpoints avoids N+1 per-plate queries.
// Insurance join: keep the cover with the latest expiry for each plate.
const fetchRickshaws = async () => {
  try {
    loading.value = true

    const [rickshawRes, opsRes, insuranceRes] = await Promise.all([
      listAllRickshaws(),
      listRickshawsWithCurrentOperator(),
      listAllInsuranceCovers(),
    ])

    const rawRickshaws = rickshawRes.data?.rickshaws       ?? []
    const rawOps       = opsRes.data?.rickshaws             ?? []
    const rawInsurance = insuranceRes.data?.insuranceCovers ?? []

    // Lookup: plateNumber → operator assignments
    const opsMap = Object.fromEntries(rawOps.map(r => [r.plateNumber, r]))

    // Lookup: plateNumber → most-current insurance cover
    const insMap = {}
    rawInsurance.forEach(cover => {
      const plate = cover.rickshaw?.plateNumber
      if (!plate) return
      const existing = insMap[plate]
      if (!existing || new Date(cover.insuranceExpiry) > new Date(existing.insuranceExpiry)) {
        insMap[plate] = cover
      }
    })

    rickshawsList.value = rawRickshaws.map(r => ({
      ...r,
      assignments_on_rickshaw: opsMap[r.plateNumber]?.assignments_on_rickshaw ?? [],
      insuranceCompany:        insMap[r.plateNumber]?.insuranceCompany        ?? null,
      insurancePolicy:         insMap[r.plateNumber]?.insurancePolicy         ?? null,
      insuranceExpiry:         insMap[r.plateNumber]?.insuranceExpiry         ?? null,
    }))
  } catch (err) {
    console.error('Failed loading fleet assets:', err)
    triggerToast('Failed to load fleet data. Check your Data Connect connection.', 'error')
  } finally {
    loading.value = false
  }
}

fetchRickshaws()

/* ─── Table computeds ───────────────────────────────────────────────── */
const filteredRickshaws = computed(() => {
  let list = rickshawsList.value
  if (searchQuery.value)
    list = list.filter(r =>
      r.plateNumber.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  if (statusFilter.value !== 'all')
    list = list.filter(r => (r.status ?? 'Active') === statusFilter.value)
  return list
})

/* ─── Cell helpers ───────────────────────────────────────────────────── */
const getActiveDriverName = (tuk) => {
  const active = tuk.assignments_on_rickshaw?.find(a => !a.endDate)
  return active?.operator?.name ?? 'Unassigned'
}

const calculateNextServiceDate = (tuk) => {
  const last = tuk.services_on_rickshaw?.[0]?.serviceDate
  if (!last) return 'N/A'
  const d = new Date(last)
  d.setMonth(d.getMonth() + 3)
  return d.toLocaleDateString('en-KE', { month: 'short', day: 'numeric', year: 'numeric' })
}

const isServiceOverdue = (tuk) => {
  const s = calculateNextServiceDate(tuk)
  return s !== 'N/A' && new Date(s) < new Date()
}

const formatDate = (dateStr) =>
  dateStr
    ? new Date(dateStr).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' })
    : '—'

const today    = new Date(); today.setHours(0, 0, 0, 0)
const warnDate = new Date(today); warnDate.setDate(warnDate.getDate() + 30)

const insuranceBadgeClass = (expiry) => {
  const d = new Date(expiry)
  if (d < today)     return 'bg-red-500/10 text-red-400 border-red-500/20'
  if (d <= warnDate) return 'bg-amber-500/10 text-amber-400 border-amber-500/20'
  return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
}

const insuranceBadgeLabel = (expiry) => {
  const d = new Date(expiry)
  if (d < today)     return 'Expired'
  if (d <= warnDate) return 'Expiring'
  return 'Valid'
}

/* ─── Modal & form state ─────────────────────────────────────────────── */
const isModalOpen  = ref(false)
const currentStep  = ref(1)
const isSubmitting = ref(false)
const isDragging   = ref(false)
const fileInputRef = ref(null)

const toast = ref({ show: false, message: '', type: 'success' })
const triggerToast = (message, type = 'success') => {
  toast.value = { show: true, message, type }
  setTimeout(() => { toast.value.show = false }, 5000)
}

const steps = [
  { num: 1, label: 'Identification' },
  { num: 2, label: 'Purchase Details' },
  { num: 3, label: 'Insurance Policy' },
]

const initialFormState = () => ({
  plateNumber: '', chassisNumber: '', model: '', color: '',
  logbookNumber: '', status: 'Active', imageUrl: '',
  purchase:  { sellerName: '', sellerContact: '', cost: null, condition: 'New', receiptUrl: '' },
  insurance: { policyProvider: '', policyNumber: '', cost: null, startDate: '', expiryDate: '', policyDocumentUrl: '' },
})
const form = ref(initialFormState())

const progressFillWidth = computed(() => ({ 1: '0%', 2: '50%', 3: '100%' }[currentStep.value]))
const nextStep = () => { if (currentStep.value < 3) currentStep.value++ }
const prevStep = () => { if (currentStep.value > 1) currentStep.value-- }

const openModal  = () => { form.value = initialFormState(); currentStep.value = 1; isModalOpen.value = true }
const closeModal = () => { if (!isSubmitting.value) isModalOpen.value = false }

const triggerFileInput     = () => fileInputRef.value?.click()
const processUploadedFile  = (file) => {
  if (!file?.type.startsWith('image/')) return
  const r = new FileReader()
  r.onload = e => { form.value.imageUrl = e.target.result }
  r.readAsDataURL(file)
}
const handleFileChange          = e => processUploadedFile(e.target.files[0])
const handleDrop                = e => { isDragging.value = false; processUploadedFile(e.dataTransfer.files[0]) }
const handleReceiptFileChange   = e => {
  const f = e.target.files[0]; if (!f) return
  const r = new FileReader(); r.onload = ev => { form.value.purchase.receiptUrl = ev.target.result }; r.readAsDataURL(f)
}
const handleInsuranceFileChange = e => {
  const f = e.target.files[0]; if (!f) return
  const r = new FileReader(); r.onload = ev => { form.value.insurance.policyDocumentUrl = ev.target.result }; r.readAsDataURL(f)
}

/* ─── Submit ─────────────────────────────────────────────────────────── */
const handleFormSubmit = async () => {
  isSubmitting.value = true
  try {
    await createRickshawWithDetails({
      plateNumber:          form.value.plateNumber.toUpperCase().trim(),
      chassisNumber:        form.value.chassisNumber.trim(),
      logbookNumber:        form.value.logbookNumber.trim(),
      model:                form.value.model?.trim()    || null,
      color:                form.value.color?.trim()    || null,
      status:               form.value.status,
      imageUrl:             form.value.imageUrl         || null,
      vendor:               form.value.purchase.sellerName?.trim() || null,
      purchasePrice:        Number(form.value.purchase.cost)       || null,
      purchaseDocumentUrl:  form.value.purchase.receiptUrl         || null,
      insuranceCompany:     form.value.insurance.policyProvider.trim(),
      insurancePolicy:      form.value.insurance.policyNumber.trim(),
      cost:                 Number(form.value.insurance.cost)      || 0,
      startDate:            form.value.insurance.startDate,
      insuranceExpiry:      form.value.insurance.expiryDate,
      insuranceDocumentUrl: form.value.insurance.policyDocumentUrl || null,
    })
    await fetchRickshaws()
    closeModal()
    triggerToast(`Unit ${form.value.plateNumber.toUpperCase()} registered successfully.`, 'success')
  } catch (err) {
    console.error('Asset write error:', err)
    triggerToast(err.message || 'Database write rejected. Check your configuration.', 'error')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
@reference "tailwindcss";
/* Single utility class that can't be expressed in Tailwind alone */
.field-input {
  @apply w-full bg-gray-900 border border-gray-800 rounded-lg text-gray-100 text-sm font-medium px-3 py-2 focus:outline-none focus:border-teal-500 transition placeholder-gray-600;
}
.field-input option {
  @apply bg-gray-950 text-gray-100;
}
</style>