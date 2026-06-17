import { http } from '@/api/client'
import type { PaginatedResponse, DeletedResponse } from './types'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface UserListItem {
  id: number
  email: string
  firstName: string
  lastName: string
  phone: string
  birthDate: string | null
  lichessUsername: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface UserDetail {
  id: number
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'member'
  phone: string
  address: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface UserSummary {
  id: number
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'member'
}

export interface UserCreated {
  id: number
  email: string
  firstName: string
  lastName: string
  role: 'admin' | 'member'
  createdAt: string
}

export interface CreateUserBody {
  email?: string
  firstName: string
  lastName: string
  role: 'admin' | 'member'
  phone: string
  address?: string | null
}

export interface UpdateUserBody {
  email?: string
  firstName?: string
  lastName?: string
  role?: 'admin' | 'member'
  phone?: string
  address?: string | null
  isActive?: boolean
}

export interface GetUsersParams {
  page?: string
  limit?: string
  role?: 'admin' | 'member'
  search?: string
}

// ---------------------------------------------------------------------------
// Endpoints
// ---------------------------------------------------------------------------

export async function getUsers(params?: GetUsersParams): Promise<PaginatedResponse<UserListItem>> {
  const response = await http.get<PaginatedResponse<UserListItem>>('/users', { params })
  return response.data as PaginatedResponse<UserListItem>
}

export async function getUserById(id: number | string): Promise<UserDetail> {
  const response = await http.get<UserDetail>(`/users/${id}`)
  return response.data as UserDetail
}

export async function createUser(body: CreateUserBody): Promise<UserCreated> {
  const response = await http.post<UserCreated>('/users', body)
  return response.data as UserCreated
}

export async function updateUser(id: number | string, body: UpdateUserBody): Promise<UserSummary> {
  const response = await http.patch<UserSummary>(`/users/${id}`, body)
  return response.data as UserSummary
}

export async function deleteUser(id: number | string): Promise<DeletedResponse> {
  const response = await http.delete<DeletedResponse>(`/users/${id}`)
  return response.data as DeletedResponse
}
