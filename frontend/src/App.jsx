import React from 'react'
import ProductList from './components/ProductList'
import { useAuth } from './context/AuthContext'

export default function App(){
  const { user, logout } = useAuth()

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>🛍️ Tienda de Productos</h1>
          <p style={{ marginTop: '10px', fontSize: '1.1em', opacity: 0.9 }}>Catálogo completo de nuestros productos</p>
        </div>
        {user && (
          <div style={{ color: 'white', textAlign: 'right' }}>
            <p style={{ margin: '0 0 5px 0', fontSize: '0.95em' }}>Hola, {user.nombre}!</p>
            <p style={{ margin: '0 0 10px 0', fontSize: '0.85em', opacity: 0.9 }}>Rol: {user.rol}</p>
            <button onClick={logout} style={{ 
              background: '#ff4757', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600'
            }}>
              ← Cerrar sesión
            </button>
          </div>
        )}
      </header>
      <main>
        <ProductList />
      </main>
    </div>
  )
}

