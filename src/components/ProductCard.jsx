
import { useState } from 'react'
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

  return (
    <article className="product-card">
      <div className="product-card-image">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="product-image-placeholder">CLUTCH</div>
        )}

        <span>{category}</span>
      </div>

      <div className="product-card-info">
        <h3>{name}</h3>

        <div className="product-card-bottom">
          <strong>US$ {Number(price || 0).toLocaleString('es-AR')}</strong>

          <button
            className="info-button"
            onClick={() => setShowInfo(!showInfo)}
          >
            {showInfo ? 'Cerrar información' : 'Ver información'}
          </button>
        </div>

        <button
          className={`add-cart-button ${added ? 'added' : ''}`}
          onClick={handleAddToCart}
        >
          {added ? '✓ AGREGADO AL CARRITO' : 'AGREGAR AL CARRITO'}
        </button>

        {showInfo && (
          <div className="product-details">
            <h4>INFORMACIÓN DEL PRODUCTO</h4>
            <p>{description}</p>
            <p><strong>Categoría:</strong> {category}</p>
            <p><strong>Precio:</strong> US$ {price}</p>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
