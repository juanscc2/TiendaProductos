import React, { createContext, useState, useCallback } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user')
    return savedUser ? JSON.parse(savedUser) : null
  })

  const [token, setToken] = useState(() => {
    return localStorage.getItem('token')
  })

  const login = useCallback(async (email, password) => {
    try {
      const response = await fetch('/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Error en el login')
      }

      const data = await response.json()

      const userData = {
        id: data.id,
        nombre: data.nombre,
        email: data.email,
        rol: data.rol
      }

      setUser(userData)
      setToken(data.token)

      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', data.token)

      return data
    } catch (error) {
      throw error
    }
  }, [])

  const register = useCallback(async (nombre, email, password) => {
    try {
      const response = await fetch('/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ nombre, email, password })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Error en el registro')
      }

      const data = await response.json()

      const userData = {
        id: data.id,
        nombre: data.nombre,
        email: data.email,
        rol: data.rol
      }

      setUser(userData)
      setToken(data.token)

      localStorage.setItem('user', JSON.stringify(userData))
      localStorage.setItem('token', data.token)

      return data
    } catch (error) {
      throw error
    }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }, [])

  const isAuthenticated = !!token && !!user

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return context
}
