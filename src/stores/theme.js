import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    colors: {
      // Core Purple System
      primary: '#3B1E54',        // Main actions (Login, Save)
      secondary: '#9B7EBD',      // Hover, focus, highlights
      tertiary: '#D4BEE4',       // Inputs, cards, soft surfaces

      // Neutrals
      background: '#EEEEEE',     // App background
      surface: '#FFFFFF',        // Card background

      // Text
      textPrimary: '#2A2A2A',    // Main text
      textSecondary: '#6B7280',  // Muted text
      textOnPrimary: '#FFFFFF', // Text on dark buttons

      // States
      border: '#D1D5DB',
      danger: '#DC2626',
      success: '#16A34A',
    }
  })
})
