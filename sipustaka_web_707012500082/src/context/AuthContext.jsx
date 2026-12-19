import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { apiRequest } from '../api/client'

const AuthContext = createContext(null)
const TOKEN_KEY = 'sipustaka_token'
const USER_KEY = 'sipustaka_user'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(USER_KEY)
    return saved ? JSON.parse(saved) : null
  })
  const [loading, setLoading] = useState(true)

  const saveSession = (nextUser, token) => {
    localStorage.setItem(TOKEN_KEY, token)
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  const clearSession = () => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setUser(null)
  }

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }

    apiRequest('/user')
      .then((nextUser) => {
        localStorage.setItem(USER_KEY, JSON.stringify(nextUser))
        setUser(nextUser)
      })
      .catch((error) => {
        if (error.status === 401) clearSession()
      })
      .finally(() => setLoading(false))
  }, [])

  const login = async (credentials) => {
    const data = await apiRequest('/login', { method: 'POST', body: credentials })
    saveSession(data.user, data.token)
    return data
  }

  const register = async (payload) => {
    const data = await apiRequest('/register', { method: 'POST', body: payload })
    saveSession(data.user, data.token)
    return data
  }

  const logout = async () => {
    try {
      await apiRequest('/logout', { method: 'POST' })
    } finally {
      clearSession()
    }
  }

  const value = useMemo(
    () => ({ user, loading, login, register, logout, clearSession }),
    [user, loading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
