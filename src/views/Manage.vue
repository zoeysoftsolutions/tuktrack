<template>
  <div class="min-h-screen bg-gray-950 text-gray-200 p-8">
    <div class="max-w-6xl mx-auto space-y-8">
      
      <div class="border-b border-gray-800 pb-5 flex justify-between items-end">
        <div>
          <h1 class="text-3xl font-light text-white tracking-wide">System Management</h1>
          <p class="text-sm text-gray-400 mt-2">Manage operational users, holiday matrices, and standard remittance schedules.</p>
        </div>
      </div>

      <div class="flex gap-8 border-b border-gray-800">
        <button 
          v-for="tab in ['users', 'holidays', 'schedules']" 
          :key="tab"
          @click="activeTab = tab"
          :class="activeTab === tab ? 'text-blue-400 border-blue-500' : 'text-gray-500 border-transparent hover:text-gray-300'"
          class="pb-4 text-sm font-medium uppercase tracking-wider border-b-2 transition-all"
        >
          {{ tab }}
        </button>
      </div>

      <div v-if="isLoading" class="flex justify-center py-20">
        <div class="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      </div>

      <div v-else-if="activeTab === 'users'" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <th class="p-5">Name</th>
              <th class="p-5">Email Address</th>
              <th class="p-5">Role</th>
              <th class="p-5 text-right">Status</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/50">
            <tr v-for="user in users" :key="user.id" class="hover:bg-gray-800/30 transition-colors">
              <td class="p-5 text-sm font-medium text-gray-100">{{ user.name }}</td>
              <td class="p-5 text-sm text-gray-400">{{ user.email }}</td>
              <td class="p-5">
                <span class="px-3 py-1 text-[10px] font-bold tracking-wider rounded border border-gray-700 bg-gray-800 text-gray-300">
                  {{ user.role }}
                </span>
              </td>
              <td class="p-5 text-right">
                <div class="inline-flex items-center gap-2">
                  <div :class="user.isActive ? 'bg-green-500' : 'bg-red-500'" class="w-2 h-2 rounded-full"></div>
                  <span class="text-sm text-gray-300">{{ user.isActive ? 'Active' : 'Disabled' }}</span>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else-if="activeTab === 'holidays'" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 h-fit shadow-2xl">
          <h3 class="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-5">Register Holiday</h3>
          <form @submit.prevent="submitHoliday" class="space-y-4">
            <div class="space-y-1.5">
              <label class="block text-xs font-medium text-gray-500">Date</label>
              <input type="date" v-model="holidayForm.date" required class="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500" />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-medium text-gray-500">Holiday Title</label>
              <input type="text" v-model="holidayForm.name" required class="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500" />
            </div>
            <div class="space-y-1.5">
              <label class="block text-xs font-medium text-gray-500">Description</label>
              <textarea v-model="holidayForm.description" rows="2" class="w-full bg-gray-950 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-200 focus:outline-none focus:border-blue-500"></textarea>
            </div>
            <div class="flex items-center gap-3 py-2">
              <input type="checkbox" v-model="holidayForm.isRecurringAnnually" id="recurring" class="w-4 h-4 rounded border-gray-700 bg-gray-950 text-blue-500 focus:ring-blue-500 focus:ring-offset-gray-900" />
              <label for="recurring" class="text-sm text-gray-400 cursor-pointer">Repeats Annually</label>
            </div>
            <button type="submit" :disabled="isSubmitting" class="w-full py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-500 disabled:opacity-50 transition-colors">
              {{ isSubmitting ? 'Saving...' : 'Add to Calendar' }}
            </button>
          </form>
        </div>

        <div class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl lg:col-span-2">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-gray-950 border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                <th class="p-5 w-32">Date</th>
                <th class="p-5">Holiday Details</th>
                <th class="p-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-800/50">
              <tr v-for="holiday in holidays" :key="holiday.date" class="hover:bg-gray-800/30 transition-colors">
                <td class="p-5 text-sm font-mono text-gray-300">{{ holiday.date }}</td>
                <td class="p-5">
                  <div class="text-sm font-medium text-gray-100 flex items-center gap-2">
                    {{ holiday.name }}
                    <span v-if="holiday.isRecurringAnnually" class="px-2 py-0.5 text-[9px] uppercase tracking-wider rounded bg-blue-900/30 text-blue-400 border border-blue-800/50">Annual</span>
                  </div>
                  <div class="text-xs text-gray-500 mt-1">{{ holiday.description }}</div>
                </td>
                <td class="p-5 text-right">
                  <button @click="removeHoliday(holiday.date)" class="text-xs font-medium text-red-400 hover:text-red-300 transition-colors">
                    Remove
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div v-else-if="activeTab === 'schedules'" class="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-2xl">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <th class="p-5">Day Type</th>
              <th class="p-5">Target Return</th>
              <th class="p-5">Effective Window</th>
              <th class="p-5">Notes</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/50">
            <tr v-for="schedule in schedules" :key="schedule.id" class="hover:bg-gray-800/30 transition-colors">
              <td class="p-5">
                <span class="text-sm font-medium text-gray-100">{{ schedule.dayType }}</span>
                <div v-if="schedule.specificDate" class="text-xs font-mono text-blue-400 mt-1">{{ schedule.specificDate }}</div>
              </td>
              <td class="p-5 text-sm font-medium text-green-400">
                {{ schedule.expectedAmount.toLocaleString(undefined, { minimumFractionDigits: 2 }) }}
              </td>
              <td class="p-5 text-sm text-gray-400 font-mono">
                {{ schedule.effectiveFrom }} &rarr; {{ schedule.effectiveTo || 'Active' }}
              </td>
              <td class="p-5 text-sm text-gray-500">{{ schedule.note }}</td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, watch } from 'vue';
import { 
  listAllUsers, 
  listAllHolidays, 
  listAllRemittanceSchedules, 
  createHoliday, 
  deleteHoliday 
} from '../generated/dataconnect'; // Adjust import path to your generated SDK

const activeTab = ref('users');
const isLoading = ref(true);
const isSubmitting = ref(false);

const users = ref([]);
const holidays = ref([]);
const schedules = ref([]);

const holidayForm = reactive({
  date: '',
  name: '',
  description: '',
  isRecurringAnnually: false
});

const loadDataForTab = async () => {
  isLoading.value = true;
  try {
    if (activeTab.value === 'users') {
      const res = await listAllUsers();
      users.value = res.data.users;
    } else if (activeTab.value === 'holidays') {
      const res = await listAllHolidays();
      holidays.value = res.data.holidays;
    } else if (activeTab.value === 'schedules') {
      const res = await listAllRemittanceSchedules();
      schedules.value = res.data.remittanceSchedules;
    }
  } catch (err) {
    console.error(`Failed to load ${activeTab.value}:`, err);
  } finally {
    isLoading.value = false;
  }
};

// Fetch data when switching tabs
watch(activeTab, loadDataForTab);

onMounted(() => {
  loadDataForTab();
});

const submitHoliday = async () => {
  isSubmitting.value = true;
  try {
    await createHoliday({ ...holidayForm });
    
    // Refresh table directly from server to guarantee sync
    const res = await listAllHolidays();
    holidays.value = res.data.holidays;

    holidayForm.date = '';
    holidayForm.name = '';
    holidayForm.description = '';
    holidayForm.isRecurringAnnually = false;
  } catch (err) {
    console.error("Mutation failed:", err);
    alert('Failed to insert holiday target matrix.');
  } finally {
    isSubmitting.value = false;
  }
};

const removeHoliday = async (targetDate) => {
  if (!confirm(`Permanently remove holiday constraints for ${targetDate}?`)) return;
  
  try {
    await deleteHoliday({ date: targetDate });
    holidays.value = holidays.value.filter(h => h.date !== targetDate);
  } catch (err) {
    console.error("Deletion failed:", err);
    alert('Failed to purge holiday matrix.');
  }
};
</script>