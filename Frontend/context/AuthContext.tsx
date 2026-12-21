'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
  useCallback,
} from 'react'
import { getCurrentUser } from '@/lib/api'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export type User = {
  id: string
  fullName: string
  email: string
  role: string
  subscriptionPlan?: string | null
  subscriptionExpiresAt?: string | null
}

type AuthContextType = {
  user: User | null
  loading: boolean
  refreshUser: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const logout = useCallback(async () => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken')

      if (API_URL && token) {
        try {
          await fetch(`${API_URL}/api/auth/logout`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
          })
        } catch {
          // Ignore network failures and still clear local auth state
        }
      }

      localStorage.removeItem('accessToken')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('email')
    }

    setUser(null)
  }, [])

  const refreshUser = useCallback(async () => {
    if (typeof window === 'undefined') {
      setUser(null)
      setLoading(false)
      return
    }

    const token = localStorage.getItem('accessToken')

    if (!token) {
      setUser(null)
      setLoading(false)
      return
    }

    try {
      const currentUser = await getCurrentUser()
      setUser(currentUser ?? null)
    } catch (error) {
      console.error('Unable to load user:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refreshUser()
  }, [refreshUser])

  return (
    <AuthContext.Provider
      value={{ user, loading, refreshUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}