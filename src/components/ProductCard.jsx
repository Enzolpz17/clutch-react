
import { useState } from 'react'

function ProductCard({ name, category, description, price, image }) {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <article className="product-card">
      <div className="product-card-image">
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <div className="product-image-placeholder">
            CLUTCH
          </div>
        )}

        <span>{category}</span>
      </div>

      <div className="product-card-info">
        <h3>{name}</h3>

        <div className="product-card-bottom">
          <strong>US$ {price}</strong>

          <button
            className="info-button"
            onClick={() => setShowInfo(!showInfo)}
          >
            {showInfo ? 'Cerrar información' : 'Ver información'}
          </button>
        </div>

        {showInfo && (
          <div className="product-details">
            <h4>INFORMACIÓN DEL PRODUCTO</h4>

            <p>{description}</p>

            <p>
              <strong>Categoría:</strong> {category}
            </p>

            <p>
              <strong>Precio:</strong> US$ {price}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}

export default ProductCard
