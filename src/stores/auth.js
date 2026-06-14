// src/stores/auth.js
import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  getAuth,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const loading = ref(true) // true until the first auth state check resolves

  const auth = getAuth()

  // ─── Bootstrap: watch Firebase auth state on store init ─────────────────
  // Returns an unsubscribe function — call it if you ever tear down the store.
  // ─── Bootstrap: watch Firebase auth state on store init ─────────────────
  const initAuthListener = () => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      // Keep the whole object so internal SDKs can read token states
      user.value = firebaseUser 
      loading.value = false
    })
  }

  // ─── Email / password login ───────────────────────────────────────────────
  const loginWithEmail = async (email, password) => {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    user.value = credential.user
    return credential.user
  }

  // ─── Google SSO login ─────────────────────────────────────────────────────
  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    const credential = await signInWithPopup(auth, provider)
    user.value = credential.user
    return credential.user
  }

  // ─── Sign out ─────────────────────────────────────────────────────────────
  const logout = async () => {
    await signOut(auth)
    user.value = null
  }

  // ─── Convenience getter ───────────────────────────────────────────────────
  const isAuthenticated = () => !!user.value

  return {
    user,
    loading,
    initAuthListener,
    loginWithEmail,
    loginWithGoogle,
    logout,
    isAuthenticated,
  }
})
