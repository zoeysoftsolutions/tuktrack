import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import './assets/styles.css'

// Must be imported before any store or view touches Firebase services.
import './firebase.js'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)

// ✅ Pinia must be registered on the app before any store is used
import { useThemeStore } from '@/stores/themeStore'
useThemeStore()  // boots the store — the watcher inside applies the theme immediately

app.mount('#app')