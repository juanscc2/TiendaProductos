import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProductList(){
  const { user, logout } = useAuth()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [idInput, setIdInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(()=>{
    fetch('/productos/list')
      .then(res => {
        if(!res.ok) throw new Error('Error al obtener productos desde la API')
        return res.json()
      })
      .then(data => setProducts(data))
      .catch(err => setError(err.message))
      .finally(()=>setLoading(false))
  }, [])

  const filteredProducts = products.filter(p => 
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      {loading && <div className="loading">Cargando productos</div>}
      {error && <div className="error">❌ {error}</div>}
      
      {!loading && !error && (
        <div>
          <section>
            <h2>📦 Listado de Productos</h2>
            <p>Total de productos disponibles: <strong>{products.length}</strong></p>
            
            {products.length > 0 && (
              <>
                <div style={{ marginBottom: '20px' }}>
                  <input 
                    type="text"
                    placeholder="🔍 Buscar por nombre..." 
                    value={searchTerm} 
                    onChange={e => setSearchTerm(e.target.value)}
                    style={{ width: '100%', maxWidth: '400px' }}
                  />
                </div>

                {filteredProducts.length > 0 ? (
                  <table className="product-table">
                    <thead>
                      <tr>
                        <th>Nombre del Producto</th>
                        <th style={{ textAlign: 'center' }}>Stock Disponible</th>
                        <th style={{ textAlign: 'center' }}>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((p, idx)=> (
                        <tr key={idx}>
                          <td><strong>{p.nombre}</strong></td>
                          <td style={{ textAlign: 'center' }}>
                            <span style={{ 
                              background: p.stock > 10 ? '#d4edda' : '#fff3cd',
                              color: p.stock > 10 ? '#155724' : '#856404',
                              padding: '5px 10px',
                              borderRadius: '4px',
                              fontWeight: 'bold'
                            }}>
                              {p.stock} unidades
                            </span>
                          </td>
                          <td style={{ textAlign: 'center' }}>
                            <Link to={`/product/${p.id || idx}`} className="btn" style={{ fontSize: '0.9em', padding: '8px 15px' }}>
                              Ver Detalle
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <div className="error" style={{ marginTop: '20px' }}>
                    No se encontraron productos que coincidan con "{searchTerm}"
                  </div>
                )}
              </>
            )}

            {products.length === 0 && (
              <div className="error">No hay productos disponibles en el catálogo</div>
            )}
          </section>

          <section className="detail-form">
            <h3>🔎 Buscar Producto por ID</h3>
            <p>Si conoces el ID del producto, ingresalo aquí para ver más detalles:</p>
            <div className="search-group">
              <input 
                type="text"
                value={idInput} 
                onChange={e => setIdInput(e.target.value)} 
                placeholder="Ej: 1, 2, 3..." 
                onKeyPress={e => {
                  if (e.key === 'Enter' && idInput) {
                    window.location.href = `/product/${idInput}`;
                  }
                }}
              />
              <Link 
                to={idInput ? `/product/${idInput}` : '#'} 
                className={`btn ${!idInput ? 'disabled' : ''}`}
                onClick={e => !idInput && e.preventDefault()}
                style={{ opacity: idInput ? 1 : 0.5, cursor: idInput ? 'pointer' : 'not-allowed' }}
              >
                ➜ Ver Detalle
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  )
}
