import axios, { type AxiosInstance, type AxiosError } from 'axios'

/**
 * Shared API error shape exposed to callers after normalization.
 * Every rejected promise carries this predictable envelope.
 */
export interface ApiError {
  status: number
  message: string
  detail?: unknown
}

// ---------------------------------------------------------------------------
// CSRF token cache – kept in memory to avoid XSS exfiltration via localStorage
// ---------------------------------------------------------------------------

let csrfToken: string | null = null

/** Store a CSRF token in memory for the request interceptor. */
export function setCsrfToken(token: string | null): void {
  csrfToken = token
}

/** Return the cached CSRF token, or `null` if not yet fetched. */
export function getCsrfToken(): string | null {
  return csrfToken
}

// ---------------------------------------------------------------------------
// Write methods that need a CSRF token header attached
// ---------------------------------------------------------------------------

const WRITE_METHODS = new Set(['post', 'put', 'patch', 'delete'])

// ---------------------------------------------------------------------------
// Axios instance – configured for local / same-origin execution
// ---------------------------------------------------------------------------

const BASE_URL = import.meta.env.VITE_API_BASE_URL as string | undefined

/** Resolved base URL for API calls (same logic used by the Axios instance). */
export function getBaseUrl(): string {
  return BASE_URL ?? '/api'
}

const http: AxiosInstance = axios.create({
  baseURL: getBaseUrl(),
  timeout: 15_000,
  withCredentials: true, // send & receive session cookies
  headers: { Accept: 'application/json' },
})

// ---------------------------------------------------------------------------
// Request interceptor – attach CSRF token to mutating requests
// ---------------------------------------------------------------------------

http.interceptors.request.use((config) => {
  if (config.method && WRITE_METHODS.has(config.method) && csrfToken) {
    config.headers.set('X-CSRF-Token', csrfToken)
  }
  return config
})

// ---------------------------------------------------------------------------
// Response interceptor – unwrap nested data envelopes
// ---------------------------------------------------------------------------

http.interceptors.response.use(
  (response) => {
    // If the server wraps payloads in `{ data: ... }`, peel one layer so
    // callers receive the inner value at `response.data`.
    // Only unwrap when `data` is the sole top-level key — paginated
    // responses carry sibling keys (e.g. `meta`) that must stay intact.
    if (
      response.data &&
      typeof response.data === 'object' &&
      'data' in response.data &&
      Object.keys(response.data as object).length === 1
    ) {
      response.data = (response.data as { data: unknown }).data
    }
    return response
  },
  (error: AxiosError) => {
    const body = error.response?.data as Record<string, unknown> | undefined

    // Extract server message from common shapes:
    //   { message: "..." }  or  { error: { message: "..." } }
    const serverMessage =
      (body as { message?: string } | undefined)?.message ??
      (body as { error?: { message?: string } } | undefined)?.error?.message

    const normalized: ApiError = {
      status: error.response?.status ?? 0,
      message: serverMessage ?? error.message ?? 'Error de red inesperado.',
      detail: body ?? null,
    }
    return Promise.reject(normalized)
  },
)

export { http }
