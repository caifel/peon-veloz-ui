import { http } from '@/api/client'
import type { PaginatedResponse, DeletedResponse } from './types'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type SystemOfPlay = 'round-robin' | 'swiss' | 'knockout' | 'match' | 'scheveningen'
export type Category = 'classical' | 'rapid' | 'blitz'

export interface TournamentListItem {
  id: number
  name: string
  startTime: string
  location: string | null
  systemOfPlay: SystemOfPlay
  category: Category
  timeControl: string
  numberOfRounds: number
  createdBy: number | null
  updatedBy: number | null
  createdAt: string
  updatedAt: string
}

export interface TournamentDetail {
  id: number
  name: string
  startTime: string
  location: string | null
  systemOfPlay: SystemOfPlay
  category: Category
  timeControl: string
  numberOfRounds: number
  createdBy: number | null
  updatedBy: number | null
  createdAt: string
  updatedAt: string
  createdByUser: {
    id: number
    email: string
    firstName: string
    lastName: string
  } | null
  updatedByUser: {
    id: number
    email: string
    firstName: string
    lastName: string
  } | null
}

export interface TournamentCreated {
  id: number
  name: string
  startTime: string
  location: string | null
  systemOfPlay: SystemOfPlay
  category: Category
  timeControl: string
  numberOfRounds: number
  createdBy: number | null
  updatedBy: number | null
  createdAt: string
  updatedAt: string
}

export interface CreateTournamentBody {
  name: string
  startTime: string
  location?: string | null
  systemOfPlay: SystemOfPlay
  category: Category
  timeControl: string
  numberOfRounds: string | number
}

export interface UpdateTournamentBody {
  name?: string
  startTime?: string
  location?: string | null
  systemOfPlay?: SystemOfPlay
  category?: Category
  timeControl?: string
  numberOfRounds?: string | number
}

export interface GetTournamentsParams {
  page?: string
  limit?: string
  search?: string
  systemOfPlay?: SystemOfPlay
  category?: Category
}

// ---------------------------------------------------------------------------
// Endpoints
// ---------------------------------------------------------------------------

export async function getTournaments(params?: GetTournamentsParams): Promise<PaginatedResponse<TournamentListItem>> {
  const response = await http.get<PaginatedResponse<TournamentListItem>>('/tournaments', { params })
  return response.data as PaginatedResponse<TournamentListItem>
}

export async function getTournamentById(id: number | string): Promise<TournamentDetail> {
  const response = await http.get<TournamentDetail>(`/tournaments/${id}`)
  return response.data as TournamentDetail
}

export async function createTournament(body: CreateTournamentBody): Promise<TournamentCreated> {
  const response = await http.post<TournamentCreated>('/tournaments', body)
  return response.data as TournamentCreated
}

export async function updateTournament(
  id: number | string,
  body: UpdateTournamentBody,
): Promise<TournamentCreated> {
  const response = await http.patch<TournamentCreated>(`/tournaments/${id}`, body)
  return response.data as TournamentCreated
}

export async function deleteTournament(id: number | string): Promise<DeletedResponse> {
  const response = await http.delete<DeletedResponse>(`/tournaments/${id}`)
  return response.data as DeletedResponse
}
