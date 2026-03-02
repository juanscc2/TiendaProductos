import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function ProtectedRoute({ children, requiredRole = null }) {
  const { isAuthenticated, user } = useAuth()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  if (requiredRole && user.rol !== requiredRole) {
    return (
      <div style={styles.container}>
        <div style={styles.errorBox}>
          <h2>🔒 Acceso Denegado</h2>
          <p>No tienes permisos para acceder a esta página.</p>
          <p>Rol requerido: <strong>{requiredRole}</strong></p>
          <p>Tu rol: <strong>{user.rol}</strong></p>
          <a href="/" style={styles.link}>← Volver al inicio</a>
        </div>
      </div>
    )
  }

  return children
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px'
  },
  errorBox: {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
    padding: '40px',
    textAlign: 'center',
    maxWidth: '400px'
  },
  link: {
    display: 'inline-block',
    marginTop: '20px',
    color: '#4A90E2',
    textDecoration: 'none',
    fontWeight: '600'
  }
}
