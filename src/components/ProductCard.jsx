
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function ProductCard({ name, category, description, price, image, product }) {
  const [showInfo, setShowInfo] = useState(false)
  const [added, setAdded] = useState(false)
  const { addToCart } = useCart()

  function handleAddToCart() {
    addToCart(product)
    setAdded(true)

    window.setTimeout(() => {
      setAdded(false)
    }, 1600)
  }

  const specifications = description
    ? description
        .split(/\s*[-–—]\s*/)
        .map(item => item.trim().replace(/^[•\-–—]\s*/, ''))
        .filter(Boolean)
    : []

  return (
    <article className="product-card">
      <Link
        to={`/producto/${product.id}`}
        className="product-card-link"
      >
        <div className="product-card-image">
          {image ? (
            <img src={image} alt={name} />
          ) : (
            <div className="product-image-placeholder">CLUTCH</div>
          )}

          <span>{category}</span>
        </div>
      </Link>

      <div className="product-card-info">
        <Link
          to={`/producto/${product.id}`}
          className="product-card-title-link"
        >
          <h3>{name}</h3>
        </Link>

        <div className="product-card-bottom">
          <strong>US$ {Number(price || 0).toLocaleString('es-AR')}</strong>

          <button
            className="info-button"
            onClick={() => setShowInfo(!showInfo)}
          >
            {showInfo ? 'Cerrar información' : 'Ver información'}
          </button>
        </div>

        <Link
          to={`/producto/${product.id}`}
          className="view-product-button"
        >
          VER PRODUCTO ↗
        </Link>

        <button
          className={`add-cart-button ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
        >
          {added ? '✓ AGREGADO AL CARRITO' : 'AGREGAR AL CARRITO'}
        </button>

        {showInfo && (
          <div className="product-details">
            <h4>INFORMACIÓN DEL PRODUCTO</h4>

            <div className="product-specifications">
              {specifications.map((item, index) => (
                <p key={index}>• {item}</p>
              ))}
            </div>

            <p><strong>Categoría:</strong> {category}</p>
            <p><strong>Precio:</strong> US$ {price}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
