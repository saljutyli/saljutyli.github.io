import { createContext, useContext } from 'react'
import type { Backend } from './backend'

export interface AdminContextValue {
  backend: Backend
}

export const AdminContext = createContext<AdminContextValue | null>(null)

export function useAdmin(): AdminContextValue {
  const value = useContext(AdminContext)
  if (!value) throw new Error('useAdmin must be used inside the dashboard')
  return value
}
