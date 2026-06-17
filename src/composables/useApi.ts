import { ref } from 'vue'
import type { ApiError } from '@/api/client'

/**
 * Reactive wrapper around an async API call.
 *
 * Returns reactive state (`data`, `isLoading`, `isRefetching`, `error`) and an
 * `execute` function.  Errors are normalised to a plain `string` using the
 * `ApiError.message` from the HTTP client interceptor.
 *
 * **SWR behaviour**: `isLoading` only fires on the initial load (no cached
 * data).  Subsequent calls set `isRefetching` so the UI can show a subtle
 * indicator while keeping the existing data visible.
 *
 * @param fn   Async function that returns the payload.
 * @param fallbackError  Default error message when the server provides none.
 */
export function useApi<T>(
  fn: () => Promise<T>,
  fallbackError = 'Error inesperado.',
) {
  const data = ref<T | null>(null)
  const isLoading = ref(false)
  const isRefetching = ref(false)
  const error = ref<string | null>(null)

  async function execute() {
    const hasData = data.value !== null
    if (hasData) {
      isRefetching.value = true
    } else {
      isLoading.value = true
    }
    error.value = null
    try {
      data.value = await fn()
    } catch (err: unknown) {
      error.value = (err as ApiError).message || fallbackError
    } finally {
      isLoading.value = false
      isRefetching.value = false
    }
  }

  return { data, isLoading, isRefetching, error, execute }
}
