function ProductCard({ name, category, description, price }) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        <span>{category}</span>
      </div>

      <div className="product-card-info">
        <h3>{name}</h3>

        <p>{description}</p>

        <div className="product-card-bottom">
          <strong>${price}</strong>

          <a href="#contacto">Consultar</a>
        </div>
      </div>
    </article>
  )
}

export default ProductCard