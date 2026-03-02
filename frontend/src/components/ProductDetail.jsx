import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProductDetail(){
  const { id } = useParams()
  const { user, logout } = useAuth()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    if(!id) {
      setError('ID de producto no especificado')
      setLoading(false)
      return
    }
    
    fetch(`/productos/${id}`)
      .then(res => {
        if(!res.ok) throw new Error(`Producto con ID ${id} no encontrado`)
        return res.json()
      })
      .then(data => setProduct(data))
      .catch(err => setError(err.message))
      .finally(()=>setLoading(false))
  }, [id])

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, color: 'white' }}>📋 Detalle del Producto</h1>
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
        <Link to="/" className="btn btn-secondary" style={{ marginBottom: '20px' }}>
          ← Volver al Catálogo
        </Link>

        {loading && <div className="loading">Cargando información del producto</div>}
        
        {error && <div className="error">⚠️ {error}</div>}
        
        {product && (
          <div className="product-detail">
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '30px',
              marginTop: '20px'
            }}>
              <div>
                <h2 style={{ color: '#2E5C8A', marginBottom: '10px' }}>
                  {product.nombre}
                </h2>
                <p style={{ fontSize: '1.1em', color: '#666' }}>
                  ID del Producto: <strong>#{id}</strong>
                </p>
              </div>
              
              <div style={{
                background: '#F0F4F8',
                padding: '20px',
                borderRadius: '8px',
                border: '2px solid #4A90E2'
              }}>
                <p style={{ marginBottom: '10px' }}>
                  <strong>📦 Unidades en Stock:</strong>
                </p>
                <div style={{
                  fontSize: '2.5em',
                  color: '#4A90E2',
                  fontWeight: 'bold'
                }}>
                  {product.stock}
                </div>
                <p style={{ 
                  marginTop: '10px', 
                  padding: '10px',
                  background: product.stock > 20 ? '#d4edda' : product.stock > 0 ? '#fff3cd' : '#f8d7da',
                  color: product.stock > 20 ? '#155724' : product.stock > 0 ? '#856404' : '#721c24',
                  borderRadius: '4px',
                  textAlign: 'center'
                }}>
                  {product.stock > 20 
                    ? '✓ Stock Disponible'
                    : product.stock > 0 
                    ? '⚠️ Stock Bajo'
                    : '❌ Sin Stock'
                  }
                </p>
              </div>
            </div>

            <div style={{
              marginTop: '30px',
              padding: '20px',
              background: '#F5F7FA',
              borderRadius: '8px',
              borderLeft: '4px solid #357ABD'
            }}>
              <h3 style={{ color: '#357ABD', marginBottom: '15px' }}>📝 Información del Producto</h3>
              <table style={{
                width: '100%',
                borderCollapse: 'collapse'
              }}>
                <tbody>
                  <tr style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#2E5C8A' }}>Nombre</td>
                    <td style={{ padding: '12px' }}>{product.nombre}</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid #ddd' }}>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#2E5C8A' }}>Stock Total</td>
                    <td style={{ padding: '12px' }}>{product.stock} unidades</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '12px', fontWeight: 'bold', color: '#2E5C8A' }}>Estado</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        background: product.stock > 0 ? '#d4edda' : '#f8d7da',
                        color: product.stock > 0 ? '#155724' : '#721c24',
                        padding: '5px 10px',
                        borderRadius: '4px'
                      }}>
                        {product.stock > 0 ? '✓ Disponible' : '✗ No disponible'}
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {product.stock > 0 && (
              <div style={{ marginTop: '20px', textAlign: 'center' }}>
                <button className="btn" style={{ fontSize: '1.1em', padding: '12px 30px' }}>
                  🛒 Agregar al Carrito
                </button>
              </div>
            )}
          </div>
        )}

        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <Link to="/" className="btn btn-secondary">
            ← Volver al Catálogo
          </Link>
        </div>
      </main>
    </div>
  )
}
