import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'
import { onAuthStateChanged } from 'firebase/auth'

// Views
import Login from '../views/Login.vue'
import Dashboard from '../views/Dashboard.vue'
import RickshawsList from '../views/RickshawsList.vue'
import RickshawCreate from '../views/RickshawCreate.vue'
import RickshawDetails from '../views/RickshawDetails.vue'
import Operators from '../views/Operators.vue'
import Service from '../views/Service.vue'
import Remittances from '../views/Remittances.vue'
import Reports from '../views/Reports.vue' // This acts as your ReportsHome
import Settings from '../views/Settings.vue'
import Expenses from '../views/Expenses.vue'
import Manage from '../views/Manage.vue'
import OperatorDetails from '../views/OperatorDetails.vue'

// Helper function to wait for Firebase Auth to initialize
const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(
      auth,
      (user) => {
        removeListener();
        resolve(user);
      },
      reject
    )
  })
}

const routes = [
  { path: '/login', component: Login, meta: { title: 'Login' } },
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', component: Dashboard, meta: { title: 'Dashboard', requiresAuth: true } },
  { path: '/rickshaws', component: RickshawsList, meta: { title: 'Fleet Registry', requiresAuth: true } },
  { path: '/rickshaws/create', component: RickshawCreate, meta: { title: 'Register New Rickshaw', requiresAuth: true } },
  { path: '/rickshaws/:plateNumber', component: RickshawDetails, meta: { title: 'Vehicle File Sheet', requiresAuth: true } },
  { path: '/operators', component: Operators, meta: { title: 'Operators', requiresAuth: true } },
  { path: '/service', component: Service, meta: { title: 'Service', requiresAuth: true } },
  { path: '/remittances', component: Remittances, meta: { title: 'Remittances', requiresAuth: true } },
  { path: '/settings', component: Settings, meta: { title: 'Settings', requiresAuth: true } },
  { path: '/expenses', component: Expenses, meta: { title: 'Fleet Expenses Ledger', requiresAuth: true } },
  { path: '/manage', component: Manage, meta: { title: 'Manage', requiresAuth: true } },

  // Reports Home Route
  { path: '/reports', component: Reports, meta: { title: 'Reports & Analytics', requiresAuth: true } },

  // ==========================================================
  // Dedicated Report Routes (Lazy Loaded from @/views/reports/)
  // ==========================================================
  { 
    path: '/reports/revenue-yield', 
    component: () => import('../views/reports/RevenueYield.vue'), 
    meta: { title: 'Report: Revenue Yield', requiresAuth: true } 
  },
  { 
    path: '/reports/profit-loss', 
    component: () => import('../views/reports/ProfitLoss.vue'), 
    meta: { title: 'Report: Profit & Loss', requiresAuth: true } 
  },
  { 
    path: '/reports/expense-breakdown', 
    component: () => import('../views/reports/ExpenseBreakdown.vue'), 
    meta: { title: 'Report: Expense Breakdown', requiresAuth: true } 
  },
  { 
    path: '/reports/waiver-impact', 
    component: () => import('../views/reports/WaiverImpact.vue'), 
    meta: { title: 'Report: Waiver Impact Analysis', requiresAuth: true } 
  },
  { 
    path: '/reports/asset-utilization', 
    component: () => import('../views/reports/AssetUtilization.vue'), 
    meta: { title: 'Report: Asset Utilization', requiresAuth: true } 
  },
  { 
    path: '/reports/service-history', 
    component: () => import('../views/reports/ServiceHistory.vue'), 
    meta: { title: 'Report: Service History', requiresAuth: true } 
  },
  { 
    path: '/reports/incident-analysis', 
    component: () => import('../views/reports/IncidentAnalysis.vue'), 
    meta: { title: 'Report: Incident & Damage', requiresAuth: true } 
  },
  { 
    path: '/reports/operator-performance', 
    component: () => import('../views/reports/OperatorPerformance.vue'), 
    meta: { title: 'Report: Operator Reliability', requiresAuth: true } 
  },
  { 
    path: '/reports/assignment-history', 
    component: () => import('../views/reports/AssignmentHistory.vue'), 
    meta: { title: 'Report: Assignment History', requiresAuth: true } 
  },
  { 
    path: '/reports/expiring-insurance', 
    component: () => import('../views/reports/ExpiringInsurance.vue'), 
    meta: { title: 'Report: Insurance Expiry Tracker', requiresAuth: true } 
  },
  { 
    path: '/reports/expiring-licenses', 
    component: () => import('../views/reports/ExpiringLicenses.vue'), 
    meta: { title: 'Report: License Expiry Tracker', requiresAuth: true } 
  },
  {
  path: '/operators/:id',
    component: () => import('@/views/OperatorDetails.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Authentication Guard
router.beforeEach(async (to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  if (requiresAuth) {
    const user = await getCurrentUser()
    if (user) {
      next() // User is authenticated, proceed
    } else {
      next('/login') // No user, redirect to login
    }
  } else {
    next()
  }
})

export default router