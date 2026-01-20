import { defineStore } from 'pinia'
import api from '@/api/axios'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: null,
    loading: false,
    error: null
  }),

  actions: {
    async login(credentials) {
      this.loading = true
      this.error = null

      try {
        const res = await api.post('/auth/login', credentials)

        // ✅ CORRECT PATH
        this.token = res.data.data.token
        this.user = res.data.data.user

        // ✅ SAVE TOKEN
        localStorage.setItem('token', this.token)

      } catch (err) {
        this.error =
          err.response?.data?.message || 'Login failed'
        throw err
      } finally {
        this.loading = false
      }
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    }
  }
})
