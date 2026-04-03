import type { User } from './types'
import { SEED_USERS } from './seed-users'

const KEY = 'dashboard_users'

export function loadUsers(): User[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(SEED_USERS))
    return SEED_USERS
  }
  try {
    return JSON.parse(raw) as User[]
  } catch {
    return SEED_USERS
  }
}
