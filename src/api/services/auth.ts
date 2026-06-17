import { http, setCsrfToken, getBaseUrl } from '@/api/client'

/** Shape returned by GET /auth/me */
export interface AuthUser {
  id: number
  email: string | null
  lichessUsername: string | null
  firstName: string
  lastName: string
  role: 'admin' | 'member'
}

/** Body for POST /auth/complete-profile */
export interface CompleteProfileBody {
  firstName: string
  lastName: string
  phone: string
  birthDate?: string
  gender?: string
}

// ---------------------------------------------------------------------------
// Auth service — plain typed functions wrapping /auth/* endpoints
// ---------------------------------------------------------------------------

/** GET /auth/csrf-token — fetch and cache a CSRF token for mutating requests. */
export async function fetchCsrfToken(): Promise<string> {
  const response = await http.get<{ token: string }>('/auth/csrf-token')
  const token = (response.data as unknown as { token: string }).token
  setCsrfToken(token)
  return token
}

/** POST /auth/logout — clear the server session. */
export async function logout(): Promise<void> {
  await http.post('/auth/logout')
}

/** GET /auth/me — fetch the currently authenticated user. */
export async function fetchUser(): Promise<AuthUser> {
  const response = await http.get<AuthUser>('/auth/me')
  return response.data as AuthUser
}

/** POST /auth/complete-profile — complete profile after first Lichess login. */
export async function completeProfile(body: CompleteProfileBody): Promise<void> {
  await http.post('/auth/complete-profile', body)
}

/** Full URL for the Lichess OAuth entry point (browser navigation, not an XHR). */
export function lichessAuthUrl(): string {
  return `${getBaseUrl()}/auth/lichess`
}
