<template>
  <div
    class="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-teal-500/30 relative"
  >

    <template v-if="!isAuthRoute">

      <!-- Mobile overlay -->
      <div
        class="fixed inset-0 z-20 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden"
        :class="sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'"
        @click="sidebarOpen = false"
        aria-hidden="true"
      />

      <!-- Sidebar -->
      <aside
        class="fixed top-0 left-0 z-30 h-full w-64
               bg-white dark:bg-gray-900
               border-r border-gray-200 dark:border-gray-800
               flex flex-col transition-transform duration-300 ease-in-out -translate-x-full lg:translate-x-0"
        :class="{ 'translate-x-0': sidebarOpen }"
      >
        <div class="flex items-center gap-3 px-6 py-3 border-b border-gray-200 dark:border-gray-800 h-16">
          <img src="./assets/icons/logo_light.png" alt="TukTrack Logo" class="h-12 w-auto dark:block hidden">
          <img src="./assets/icons/logo_light.png"  alt="TukTrack Logo" class="h-12 w-auto dark:hidden block">
        </div>

        <nav class="flex-1 overflow-y-auto py-6 px-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-800">

          <div class="space-y-1">
            <p class="px-3 pb-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Overview</p>
            <router-link to="/dashboard" class="nav-item" active-class="nav-item-active" @click="close">
              <LayoutDashboard class="w-5 h-5 opacity-70" />
              <span>Dashboard</span>
            </router-link>
          </div>

          <div class="space-y-1">
            <p class="px-3 pb-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Fleet Operations</p>
            <router-link to="/rickshaws" class="nav-item" active-class="nav-item-active" @click="close">
              <CarFront class="w-5 h-5 opacity-70" />
              <span>Rickshaws</span>
            </router-link>
            <router-link to="/operators" class="nav-item" active-class="nav-item-active" @click="close">
              <Users class="w-5 h-5 opacity-70" />
              <span>Operators</span>
            </router-link>
            <router-link to="/service" class="nav-item" active-class="nav-item-active" @click="close">
              <Wrench class="w-5 h-5 opacity-70" />
              <span>Service & Repair</span>
            </router-link>
          </div>

          <div class="space-y-1">
            <p class="px-3 pb-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Finance & M-Pesa</p>
            <router-link to="/remittances" class="nav-item" active-class="nav-item-active" @click="close">
              <Banknote class="w-5 h-5 opacity-70" />
              <span>Remittances</span>
            </router-link>
            <router-link to="/expenses" class="nav-item" active-class="nav-item-active" @click="close">
              <ReceiptText class="w-5 h-5 opacity-70" />
              <span>Expenses</span>
            </router-link>
            <router-link to="/reports" class="nav-item" active-class="nav-item-active" @click="close">
              <PieChart class="w-5 h-5 opacity-70" />
              <span>Reports</span>
            </router-link>
          </div>

          <div class="space-y-1">
            <p class="px-3 pb-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider">Administration</p>
            <router-link to="/settings" class="nav-item" active-class="nav-item-active" @click="close">
              <Settings class="w-5 h-5 opacity-70" />
              <span>Settings</span>
            </router-link>
            <router-link to="/manage" class="nav-item" active-class="nav-item-active" @click="close">
              <Wrench class="w-5 h-5 opacity-70" />
              <span>Manage</span>
            </router-link>
          </div>
        </nav>

        <div class="p-4 border-t border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/50">
          <button
            @click="handleLogout"
            class="flex items-center gap-3 w-full px-3 py-2.5 text-sm font-medium
                   text-gray-500 dark:text-gray-300 rounded-lg transition-colors
                   hover:text-red-500 hover:bg-red-500/10"
          >
            <LogOut class="w-5 h-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- Main content area -->
      <div class="lg:pl-64 flex flex-col min-h-screen transition-all duration-300">

        <!-- Header -->
        <header
          class="sticky top-0 z-10
                 bg-white/80 dark:bg-gray-900/80
                 backdrop-blur-md
                 border-b border-gray-200 dark:border-gray-800
                 px-4 sm:px-6 h-16 flex items-center justify-between gap-4 shadow-sm"
        >
          <div class="flex items-center gap-4">
            <!-- Hamburger -->
            <button
              class="lg:hidden flex items-center justify-center w-9 h-9 rounded-md
                     text-gray-500 dark:text-gray-400
                     hover:text-gray-900 dark:hover:text-gray-100
                     hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              @click="sidebarOpen = !sidebarOpen"
              aria-label="Toggle Navigation"
            >
              <Menu v-if="!sidebarOpen" class="w-5 h-5" />
              <X v-else class="w-5 h-5" />
            </button>

            <div>
              <h1 class="text-base font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
                {{ $route.meta.title || 'TukTrack Platform' }}
              </h1>
              <p class="text-xs text-gray-400 dark:text-gray-500 hidden sm:block">{{ formattedDate }}</p>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <!-- Global loading badge -->
            <transition
              enter-active-class="transition ease-out duration-200"
              enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition ease-in duration-150"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0 scale-95"
            >
              <div
                v-if="isGlobalLoading"
                class="flex items-center gap-2 text-xs font-medium text-teal-600 dark:text-teal-400
                       bg-teal-500/10 border border-teal-500/20 rounded-full px-3 py-1.5 shadow-sm"
              >
                <Loader2 class="w-3.5 h-3.5 animate-spin" />
                <span class="hidden sm:inline">Syncing...</span>
              </div>
            </transition>

            <!-- ✅ Theme toggle -->
            <button
              @click="themeStore.toggleTheme()"
              class="flex items-center justify-center w-9 h-9 rounded-md transition-colors
                     text-gray-500 dark:text-gray-400
                     hover:text-gray-900 dark:hover:text-gray-100
                     hover:bg-gray-100 dark:hover:bg-gray-800"
              :title="themeStore.isDark ? 'Switch to light mode' : 'Switch to dark mode'"
              aria-label="Toggle theme"
            >
              <!-- Sun — visible in dark mode -->
              <Sun v-if="themeStore.isDark" class="w-5 h-5 text-yellow-400" />
              <!-- Moon — visible in light mode -->
              <Moon v-else class="w-5 h-5" />
            </button>
          </div>
        </header>

        <main class="flex-1 overflow-x-hidden bg-gray-50 dark:bg-gray-950">
          <router-view class="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto" />
        </main>
      </div>

    </template>

    <template v-else>
      <router-view />
    </template>

    <!-- Toast notifications -->
    <div class="fixed bottom-5 right-5 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      <Toast
        v-for="toast in uiStore.toasts"
        :key="toast.id"
        :message="toast.message"
        :type="toast.type"
        class="pointer-events-auto"
        @close="uiStore.removeToast(toast.id)"
      />
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRickshawStore }  from './stores/rickshaws.js'
import { useOperatorStore }  from './stores/operators.js'
import { useFinanceStore }   from './stores/finance.js'
import { useUiStore }        from './stores/ui.js'
import { useThemeStore }     from './stores/themeStore.js'   // ✅ new

import Toast from './components/ui/Toast.vue'

import {
  LayoutDashboard, CarFront, Users, ClipboardList,
  Banknote, ReceiptText, PieChart, Settings, Wrench,
  LogOut, Loader2, Menu, X,
  Sun, Moon                                                  // ✅ new icons
} from 'lucide-vue-next'

const route  = useRoute()
const router = useRouter()

const rickshawsStore = useRickshawStore()
const operatorsStore = useOperatorStore()
const financeStore   = useFinanceStore()
const uiStore        = useUiStore()
const themeStore     = useThemeStore()                       // ✅ new

const sidebarOpen = ref(false)

const AUTH_ROUTES  = ['/login', '/register', '/forgot-password']
const isAuthRoute  = computed(() => AUTH_ROUTES.includes(route.path))

const close    = () => { sidebarOpen.value = false }
const onKeydown = (e) => { if (e.key === 'Escape') close() }

const isGlobalLoading = computed(() =>
  rickshawsStore.loading || operatorsStore.loading || financeStore.loading
)

const formattedDate = computed(() =>
  new Date().toLocaleDateString('en-KE', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })
)

async function handleLogout() {
  close()
  rickshawsStore.$reset()
  operatorsStore.$reset()
  financeStore.$reset()
  uiStore.$reset()
  router.push('/login')
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  rickshawsStore.fetchAllRickshaws()
  operatorsStore.fetchAllOperators()
  financeStore.fetchAllExpenses()
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<style scoped>
@reference "tailwindcss";

.nav-item {
  @apply flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
         text-gray-500 dark:text-gray-400
         hover:bg-gray-100 dark:hover:bg-gray-800
         hover:text-gray-900 dark:hover:text-gray-100;
}

.nav-item-active {
  @apply bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 shadow-sm;
}
</style>