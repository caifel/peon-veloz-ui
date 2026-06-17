import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import * as authService from '@/api/services/auth'
import { setCsrfToken } from '@/api/client'
import type { AuthUser } from '@/api/services/auth'

export type { AuthUser }

export const useAuthStore = defineStore('auth', () => {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const user = ref<AuthUser | null>(null)
  const isLoading = ref(false)
  const isInitialized = ref(false)
  const error = ref<string | null>(null)

  // ---------------------------------------------------------------------------
  // Getters
  // ---------------------------------------------------------------------------

  const isAuthenticated = computed(() => user.value !== null)

  /** True when the user logged in via Lichess but hasn't completed their profile. */
  const needsProfile = computed(() => {
    if (!user.value) return false
    return !user.value.firstName || !user.value.lastName
  })

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  /** Fetch the current user and update local state. Returns true on success. */
  async function fetchUser(): Promise<boolean> {
    try {
      user.value = await authService.fetchUser()
      return true
    } catch {
      user.value = null
      return false
    }
  }

  /**
   * Called once at app startup. Attempts to restore an existing session.
   * If a session cookie exists, fetches the user and a fresh CSRF token.
   */
  async function init(): Promise<void> {
    if (isInitialized.value) return

    isLoading.value = true
    error.value = null

    try {
      const ok = await fetchUser()
      if (ok) {
        await authService.fetchCsrfToken()
      }
    } finally {
      isLoading.value = false
      isInitialized.value = true
    }
  }

  /** Logout — clears the server session and local state. */
  async function logout(): Promise<void> {
    isLoading.value = true
    error.value = null

    try {
      await authService.logout()
    } catch {
      // Even if the server call fails, clear local state so the UI isn't stuck.
    } finally {
      user.value = null
      setCsrfToken(null)
      isInitialized.value = false
      isLoading.value = false
    }
  }

  /** Complete profile after first Lichess login, then refresh user state. */
  async function completeProfile(body: authService.CompleteProfileBody): Promise<void> {
    await authService.completeProfile(body)
    await fetchUser()
  }

  return {
    // state
    user,
    isLoading,
    isInitialized,
    error,
    // getters
    isAuthenticated,
    needsProfile,
    // actions
    init,
    logout,
    completeProfile,
    fetchUser,
  }
})
