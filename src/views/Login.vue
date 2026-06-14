<template>
  <div class="login-page">

    <!-- ── Left panel ─────────────────────────────── -->
    <div class="left-panel">

      <!-- Organic wave shapes (SVG, decorative) -->
      <svg class="waves" viewBox="0 0 520 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- large back blob -->
        <path
          d="M-60 120 C60 20, 220 80, 280 200 C340 320, 260 440, 160 500 C60 560, -80 500, -100 380 C-120 260, -180 220, -60 120Z"
          fill="rgba(255,255,255,0.07)"
        />
        <!-- mid blob -->
        <path
          d="M180 -40 C300 0, 420 80, 440 220 C460 360, 360 440, 260 420 C160 400, 80 320, 100 200 C120 80, 60 -80, 180 -40Z"
          fill="rgba(255,255,255,0.07)"
        />
        <!-- small front blob -->
        <path
          d="M60 380 C120 320, 220 340, 260 420 C300 500, 240 580, 160 560 C80 540, 0 500, 20 440 C40 380, 0 440, 60 380Z"
          fill="rgba(255,255,255,0.1)"
        />
        <!-- decorative dots -->
        <circle cx="80"  cy="80"  r="6" fill="rgba(255,255,255,0.25)" />
        <circle cx="420" cy="140" r="4" fill="rgba(255,255,255,0.2)"  />
        <circle cx="340" cy="500" r="8" fill="rgba(255,255,255,0.15)" />
        <circle cx="60"  cy="520" r="5" fill="rgba(255,255,255,0.2)"  />
        <!-- plus signs -->
        <g stroke="rgba(255,255,255,0.3)" stroke-width="2" stroke-linecap="round">
          <line x1="370" y1="60"  x2="370" y2="80"  /><line x1="360" y1="70"  x2="380" y2="70"  />
          <line x1="140" y1="460" x2="140" y2="480" /><line x1="130" y1="470" x2="150" y2="470" />
        </g>
        <!-- small diamond -->
        <rect x="390" y="380" width="12" height="12" rx="2"
              fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"
              transform="rotate(45 396 386)" />
      </svg>

      <!-- Content -->
      <div class="left-content">
        <div class="left-logo">
          <i data-lucide="truck" class="logo-icon"></i>
          <span>TukTrack</span>
        </div>
        <h1 class="left-headline">Welcome back!</h1>
        <p class="left-sub">Sign in to access your fleet management dashboard and keep your business moving.</p>
      </div>
    </div>

    <!-- ── Right panel ────────────────────────────── -->
    <div class="right-panel">
      <div class="form-card">
        <h2 class="form-title">Sign In</h2>

        <div v-if="error" class="form-error">
          <i data-lucide="alert-circle"></i>
          {{ error }}
        </div>

        <div class="field">
          <label for="email">Username or email</label>
          <div class="input-wrap">
            <i data-lucide="mail"></i>
            <input
              id="email"
              v-model="email"
              type="email"
              placeholder="you@example.com"
              autocomplete="email"
              @keyup.enter="handleLogin"
            />
          </div>
        </div>

        <div class="field">
          <label for="password">Password</label>
          <div class="input-wrap">
            <i data-lucide="lock"></i>
            <input
              id="password"
              v-model="password"
              :type="showPwd ? 'text' : 'password'"
              placeholder="••••••••"
              autocomplete="current-password"
              @keyup.enter="handleLogin"
            />
            <button class="pwd-toggle" @click="showPwd = !showPwd" :aria-label="showPwd ? 'Hide password' : 'Show password'">
              <i :data-lucide="showPwd ? 'eye-off' : 'eye'"></i>
            </button>
          </div>
        </div>

        <div class="form-row">
          <label class="remember">
            <input type="checkbox" v-model="remember" />
            <span>Remember me</span>
          </label>
          <a href="#" class="forgot">Forgot password?</a>
        </div>

        <button class="btn-signin" @click="handleLogin" :disabled="loading">
          <i v-if="loading" data-lucide="loader-2" class="spin"></i>
          <span>{{ loading ? 'Signing in…' : 'Sign In' }}</span>
        </button>

        <p class="form-footer">
          New here? <a href="#">Create an account</a>
        </p>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { auth } from '../firebase'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'
import { useToast } from '../composables/useToast'

const email = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()
const { addToast } = useToast()

const handleLogin = async () => {
  loading.value = true
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/dashboard')
  } catch (error) {
    addToast('Invalid credentials. Please try again.', 'error')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* ── Page layout ────────────────────────────────── */
.login-page {
  display: flex;
  min-height: 100vh;
  min-width: 100vw;
  font-family: 'Nunito', 'Segoe UI', sans-serif;
}

/* ── Left panel ─────────────────────────────────── */
.left-panel {
  position: relative;
  flex: 1;
  background: linear-gradient(135deg, #0a5252 0%, #0d6e6e 50%, #16a34a 100%);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.waves {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.left-content {
  position: relative;
  z-index: 1;
  padding: 48px;
  max-width: 380px;
}

.left-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 60px;
}

.logo-icon {
  width: 28px;
  height: 28px;
  color: #fff;
}

.left-headline {
  font-size: 42px;
  font-weight: 800;
  color: #fff;
  line-height: 1.15;
  margin: 0 0 16px;
}

.left-sub {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.82);
  line-height: 1.7;
  margin: 0;
}

/* ── Right panel ────────────────────────────────── */
.right-panel {
  flex: 1;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 24px;
}

.form-card {
  width: 100%;
  max-width: 360px;
}

.form-title {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a2e;
  margin: 0 0 28px;
}

/* ── Error banner ───────────────────────────────── */
.form-error {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #fff0f0;
  border: 1px solid #fbb;
  color: #c0392b;
  font-size: 13px;
  border-radius: 8px;
  padding: 10px 14px;
  margin-bottom: 18px;
}

.form-error i { width: 16px; height: 16px; flex-shrink: 0; }

/* ── Fields ─────────────────────────────────────── */
.field {
  margin-bottom: 18px;
}

.field label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: #555;
  margin-bottom: 6px;
}

.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.input-wrap > i:first-child {
  position: absolute;
  left: 12px;
  width: 16px;
  height: 16px;
  color: #aaa;
  pointer-events: none;
}

.input-wrap input {
  width: 100%;
  height: 44px;
  padding: 0 42px 0 40px;
  border: 1.5px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  color: #1a1a2e;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #fafafa;
  box-sizing: border-box;
}

.input-wrap input:focus {
  border-color: #0d6e6e;
  box-shadow: 0 0 0 3px rgba(155, 115, 214, 0.15);
  background: #fff;
}

.input-wrap input::placeholder { color: #ccc; }

.pwd-toggle {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: #aaa;
  display: flex;
  align-items: center;
}

.pwd-toggle i { width: 16px; height: 16px; }
.pwd-toggle:hover { color: #0d6e6e; }

/* ── Remember / forgot row ──────────────────────── */
.form-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.remember {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
}

.remember input[type="checkbox"] {
  accent-color: #0d6e6e;
  width: 15px;
  height: 15px;
}

.forgot {
  font-size: 13px;
  color: #0d6e6e;
  text-decoration: none;
  font-weight: 600;
}

.forgot:hover { text-decoration: underline; }

/* ── Sign in button ─────────────────────────────── */
.btn-signin {
  width: 100%;
  height: 46px;
  background: linear-gradient(135deg, #0a5252, #0d6e6e);
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  letter-spacing: 0.3px;
  transition: opacity 0.2s, transform 0.15s;
}

.btn-signin:hover:not(:disabled)  { opacity: 0.9; transform: translateY(-1px); }
.btn-signin:active:not(:disabled) { transform: scale(0.98); }
.btn-signin:disabled               { opacity: 0.65; cursor: not-allowed; }

.btn-signin i { width: 18px; height: 18px; }

@keyframes spin { to { transform: rotate(360deg); } }
.spin { animation: spin 0.8s linear infinite; }

/* ── Footer ─────────────────────────────────────── */
.form-footer {
  text-align: center;
  margin-top: 20px;
  font-size: 13px;
  color: #888;
}

.form-footer a { color: #0d6e6e; font-weight: 600; text-decoration: none; }
.form-footer a:hover { text-decoration: underline; }

/* ── Mobile: stack panels ───────────────────────── */
@media (max-width: 700px) {
  .login-page  { flex-direction: column; }
  .left-panel  { min-height: 220px; flex: none; }
  .left-content { padding: 32px 24px; }
  .left-headline { font-size: 30px; }
  .right-panel { padding: 32px 20px; }
}
</style>