
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import pcProducts from '../services/pcProducts'
import peripheralProducts from '../services/peripheralProducts'
import notebookProducts from '../services/notebookProducts'
import { getProducts } from '../services/productService'

function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()

  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function findProduct() {
      setLoading(true)
      setProduct(null)

      try {
        const savedProducts = JSON.parse(
          localStorage.getItem('clutch-products') || '[]'
        )

        const catalog = [
          ...pcProducts,
          ...notebookProducts,
          ...peripheralProducts
        ]

        const found =
          savedProducts.find(item => String(item.id) === String(id)) ||
          catalog.find(item => String(item.id) === String(id))

        let result = found

        if (!result && /^\d+$/.test(id)) {
          try {
            const apiProducts = await getProducts()
            result = apiProducts.find(
              item => String(item.id) === String(id)
            )
          } catch (error) {
            console.error('Error buscando producto en API:', error)
          }
        }

        if (!cancelled) {
          setProduct(result || null)
          setLoading(false)
        }
      } catch (error) {
        console.error('Error buscando producto:', error)

        if (!cancelled) {
          setProduct(null)
          setLoading(false)
        }
      }
    }

    findProduct()

    return () => {
      cancelled = true
    }
  }, [id])

  const formatPrice = price =>
    new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(Number(price) || 0)

  if (loading) {
    return (
      <main className="product-detail-page">
        <p>CARGANDO PRODUCTO...</p>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="product-detail-page">
        <div className="detail-not-found">
          <h2>PRODUCTO NO ENCONTRADO</h2>
          <Link to="/productos" className="detail-back-button">
            VOLVER A PRODUCTOS
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="product-detail-page">
      <div className="detail-breadcrumb">
        <Link to="/">Inicio</Link> / <Link to="/productos">Productos</Link>
        {' / '}
        {product.title}
      </div>

      <section className="product-detail-layout">
        <div className="detail-image-container">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.title} />
          ) : (
            <div className="detail-image-placeholder">CLUTCH</div>
          )}
        </div>

        <div className="detail-product-info">
          <span className="detail-category">
            {product.category || 'CLUTCH GAMING'}
          </span>

          <h1>{product.title}</h1>

          <p className="detail-description">{product.description}</p>

          <div className="detail-price">
            {formatPrice(product.price)}
          </div>

          <div className="detail-quantity">
            <span>CANTIDAD</span>

            <div className="quantity-control">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                −
              </button>

              <strong>{quantity}</strong>

              <button onClick={() => setQuantity(q => q + 1)}>
                +
              </button>
            </div>
          </div>

          <p className="detail-total">
            TOTAL: {formatPrice(Number(product.price) * quantity)}
          </p>

          <button
            className="detail-cart-button"
            onClick={() => {
              for (let i = 0; i < quantity; i++) {
                addToCart(product)
              }
            }}
          >
            AGREGAR AL CARRITO
          </button>

          <button
            className="detail-buy-button"
            onClick={() => {
              for (let i = 0; i < quantity; i++) {
                addToCart(product)
              }
            }}
          >
            COMPRAR
          </button>

          <Link to="/productos" className="detail-continue-link">
            ← SEGUIR EXPLORANDO PRODUCTOS
          </Link>
        </div>
      </section>
    </main>
  )
}

export default ProductDetail
