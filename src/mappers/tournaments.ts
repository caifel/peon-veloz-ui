import type {
  TournamentListItem,
  SystemOfPlay,
  Category,
} from '@/api/services/tournaments'

const SYSTEM_LABELS: Record<SystemOfPlay, string> = {
  'round-robin': 'Round Robin',
  swiss: 'Suizo',
  knockout: 'Eliminación',
  match: 'Match',
  scheveningen: 'Scheveningen',
}

const CATEGORY_LABELS: Record<Category, string> = {
  classical: 'Clásico',
  rapid: 'Rápido',
  blitz: 'Blitz',
}

export interface TournamentViewItem {
  id: number
  name: string
  categoryLabel: string
  systemLabel: string
  rounds: number
  startDate: string
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}

function formatDate(date: string): string {
  const d = new Date(date)
  const dayName = d.toLocaleDateString('es-ES', { weekday: 'long' })
  const day = d.getDate()
  const month = d.toLocaleDateString('es-ES', { month: 'long' })
  return `${capitalize(dayName)} ${day} de ${capitalize(month)}`
}

export function mapTournamentListItem(item: TournamentListItem): TournamentViewItem {
  return {
    id: item.id,
    name: item.name,
    categoryLabel: CATEGORY_LABELS[item.category] ?? item.category,
    systemLabel: SYSTEM_LABELS[item.systemOfPlay] ?? item.systemOfPlay,
    rounds: item.numberOfRounds,
    startDate: formatDate(item.startTime),
  }
}
