// src/composables/useAuth.js

import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/axios'          // ← your axios instance
// or use authApi from auth.js if you prefer fetch

const router = useRouter()
const authStore = useAuthStore()

export const useAuth = () => {
  const isLoading = ref(false)
  const error = ref(null)

  const login = async (credentials) => {
    isLoading.value = true
    error.value = null

    try {
      // Use axios or fetch – here using your axios instance
      const response = await api.post('/auth/login', credentials)
      const data = response.data

      authStore.login(data)   // stores user + token + role

      // ── Role-based post-login logic ───────────────────────────────
      if (authStore.isAdmin) {
        // Admin → trigger OTP flow
        await requestAdminOTP()           // new function (see below)
        router.push({ name: 'verify-otp-admin' })  // or same verify-otp but with flag
      } else {
        // Normal user → direct to home
        router.push({ name: 'home' })     // or '/dashboard' or '/user/home'
      }
      // ──────────────────────────────────────────────────────────────

    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // New: Request OTP specifically for admin (after successful password login)
  const requestAdminOTP = async () => {
    try {
      await api.post('/auth/admin/otp-request', {}, {
        headers: { Authorization: `Bearer ${authStore.token}` }
      })
      // OTP sent → now user must verify
    } catch (err) {
      console.error('Failed to request admin OTP', err)
      // Optionally show message: "Could not send OTP – contact support"
    }
  }

  // OTP verification (used by VerifyOTP.vue for admin)
  const verifyOTP = async (otp) => {
    try {
      const response = await api.post('/auth/otp-verify', { otp }, {
        headers: { Authorization: `Bearer ${authStore.token}` }
      })
      // If success → backend may return final token or just 200
      // You can refresh user data if needed
      router.push({ name: 'admin-dashboard' })
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Invalid OTP')
    }
  }

  return {
    login,
    verifyOTP,
    requestAdminOTP,
    isLoading,
    error
  }
}