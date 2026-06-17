import type { UserListItem } from '@/api/services/users'
import { whatsappUrl } from './utils'

export interface MemberViewItem {
  id: number
  fullName: string
  phone: string
  phoneLink: string
  lichessUsername: string | null
  lichessUrl: string | null
  age: number | null
  isActive: boolean
  activeLabel: string
}

/** Returns age in full years from a YYYY-MM-DD (or ISO) date string, or null. */
function birthDateToAge(birthDate: string | null): number | null {
  if (!birthDate) return null
  const today = new Date()
  const birth = new Date(birthDate)
  let age = today.getFullYear() - birth.getFullYear()
  const m = today.getMonth() - birth.getMonth()
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

export function mapMemberListItem(item: UserListItem): MemberViewItem {
  return {
    id: item.id,
    fullName: `${item.firstName} ${item.lastName}`,
    phone: item.phone,
    phoneLink: whatsappUrl(item.phone),
    lichessUsername: item.lichessUsername,
    lichessUrl: item.lichessUsername
      ? `https://lichess.org/@/${item.lichessUsername}`
      : null,
    age: birthDateToAge(item.birthDate),
    isActive: item.isActive,
    activeLabel: item.isActive ? 'Activo' : 'Inactivo',
  }
}
