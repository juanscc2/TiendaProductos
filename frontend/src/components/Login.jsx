import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (!email || !password) {
        throw new Error('Por favor completa todos los campos')
      }

      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <div style={styles.header}>
          <h1 style={styles.title}>🔐 Tienda de Productos</h1>
          <p style={styles.subtitle}>Inicia sesión en tu cuenta</p>
        </div>

        {error && (
          <div style={styles.errorBox}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              ✉️ Correo Electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tue-correo@ejemplo.com"
              style={styles.input}
              disabled={loading}
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>
              🔑 Contraseña
            </label>
            <div style={styles.passwordWrapper}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tu contraseña"
                style={styles.input}
                disabled={loading}
              />
              <button
                type="button"
                style={styles.togglePassword}
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.6 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '⏳ Iniciando sesión...' : '→ Iniciar Sesión'}
          </button>
        </form>

        <div style={styles.divider}>
          o
        </div>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            ¿No tienes cuenta?{' '}
            <Link to="/register" style={styles.link}>
              Regístrate aquí
            </Link>
          </p>
        </div>

        <div style={styles.demoBox}>
          <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#666' }}>
            <strong>Demo Credentials:</strong>
          </p>
          <p style={{ margin: '3px 0', fontSize: '0.85em', color: '#888' }}>
            Admin: admin@tienda.com / admin123
          </p>
          <p style={{ margin: '3px 0', fontSize: '0.85em', color: '#888' }}>
            User: user@tienda.com / user123
          </p>
        </div>
      </div>
    </div>
  )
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
  loginBox: {
    background: '#fff',
    borderRadius: '12px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
    width: '100%',
    maxWidth: '400px',
    padding: '40px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '30px'
  },
  title: {
    color: '#2E5C8A',
    margin: '0 0 10px',
    fontSize: '1.8em',
    fontWeight: '700'
  },
  subtitle: {
    color: '#666',
    margin: '0',
    fontSize: '1em'
  },
  errorBox: {
    background: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb'
  },
  form: {
    marginBottom: '20px'
  },
  formGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    color: '#333',
    fontWeight: '600',
    fontSize: '0.95em'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '6px',
    fontSize: '1em',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box',
    fontFamily: 'inherit'
  },
  passwordWrapper: {
    position: 'relative'
  },
  togglePassword: {
    position: 'absolute',
    right: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    fontSize: '1.2em',
    cursor: 'pointer',
    padding: '5px'
  },
  button: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #4A90E2 0%, #357ABD 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    fontSize: '1em',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  },
  divider: {
    textAlign: 'center',
    margin: '20px 0',
    color: '#ddd',
    fontWeight: 'bold'
  },
  footer: {
    textAlign: 'center',
    marginBottom: '20px'
  },
  footerText: {
    margin: '0',
    color: '#666',
    fontSize: '0.95em'
  },
  link: {
    color: '#4A90E2',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 0.3s ease'
  },
  demoBox: {
    background: '#F0F4F8',
    padding: '12px',
    borderRadius: '6px',
    borderLeft: '4px solid #4A90E2'
  }
}
