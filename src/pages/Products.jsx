
import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { getProducts } from '../services/productService'
import peripheralProducts from '../services/peripheralProducts'
import pcProducts from '../services/pcProducts'

function Products() {
  const [searchParams] = useSearchParams()

  const validCategories = ['notebooks', 'pcs', 'perifericos']
  const requestedCategory = searchParams.get('categoria')

  const [hasSavedProducts] = useState(() => {
    return Boolean(localStorage.getItem('clutch-products'))
  })

  const [products, setProducts] = useState(() => {
    try {
      const savedProducts = localStorage.getItem('clutch-products')

      return savedProducts
        ? JSON.parse(savedProducts)
        : [...pcProducts, ...peripheralProducts]
    } catch {
      return [...pcProducts, ...peripheralProducts]
    }
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [activeCategory, setActiveCategory] = useState(
    validCategories.includes(requestedCategory)
      ? requestedCategory
      : 'notebooks'
  )

  const [editingId, setEditingId] = useState(null)

  const emptyForm = {
    title: '',
    category: '',
    description: '',
    price: '',
    thumbnail: ''
  }

  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    if (validCategories.includes(requestedCategory)) {
      setActiveCategory(requestedCategory)
      cancelEdit()
    }
  }, [requestedCategory])

  // Guardar productos automáticamente
  useEffect(() => {
    localStorage.setItem(
      'clutch-products',
      JSON.stringify(products)
    )
  }, [products])

  // Cargar productos desde la API si todavía no hay datos guardados
  useEffect(() => {
    async function loadProducts() {
      if (hasSavedProducts) {
        setLoading(false)
        return
      }

      try {
        const data = await getProducts()

        setProducts([
          ...data,
          ...pcProducts,
          ...peripheralProducts
        ])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [hasSavedProducts])

  const visibleProducts = products.filter(
  product => product.type === activeCategory
)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const productData = {
      ...formData,
      price: Number(formData.price),
      type: activeCategory
    }

    if (editingId !== null) {
      setProducts(products.map(product =>
        product.id === editingId
          ? { ...product, ...productData }
          : product
      ))

      setEditingId(null)
    } else {
      const newProduct = {
        ...productData,
        id: Date.now()
      }

      setProducts([...products, newProduct])
    }

    setFormData(emptyForm)
  }

  function handleEdit(product) {
    setEditingId(product.id)

    setFormData({
      title: product.title || '',
      category: product.category || '',
      description: product.description || '',
      price: product.price || '',
      thumbnail: product.thumbnail || ''
    })

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  function handleDelete(id) {
    setProducts(products.filter(
      product => product.id !== id
    ))

    if (editingId === id) {
      cancelEdit()
    }
  }

  function cancelEdit() {
    setEditingId(null)
    setFormData(emptyForm)
  }

  function changeCategory(category) {
    setActiveCategory(category)
    cancelEdit()
  }

  return (
    <main className="products-page">
      <section id="productos">
        <h2>EXPLORÁ NUESTROS PRODUCTOS</h2>

        <div className="category-filters">
          <button
            className={activeCategory === 'notebooks' ? 'active' : ''}
            onClick={() => changeCategory('notebooks')}
          >
            Notebooks
          </button>

          <button
            className={activeCategory === 'pcs' ? 'active' : ''}
            onClick={() => changeCategory('pcs')}
          >
            PCs armadas
          </button>

          <button
            className={activeCategory === 'perifericos' ? 'active' : ''}
            onClick={() => changeCategory('perifericos')}
          >
            Periféricos
          </button>
        </div>

        <div className="product-admin">
          <h3>
            {editingId !== null
              ? 'EDITAR PRODUCTO'
              : 'AGREGAR PRODUCTO'}
          </h3>

          <form onSubmit={handleSubmit} className="product-form">
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Nombre del producto"
              required
            />

            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="Categoría"
              required
            />

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Descripción"
              required
            />

            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              placeholder="Precio"
              required
            />

            <input
              name="thumbnail"
              value={formData.thumbnail}
              onChange={handleChange}
              placeholder="URL de imagen (opcional)"
            />

            <button type="submit">
              {editingId !== null
                ? 'GUARDAR CAMBIOS'
                : 'AGREGAR PRODUCTO'}
            </button>

            {editingId !== null && (
              <button type="button" onClick={cancelEdit}>
                CANCELAR EDICIÓN
              </button>
            )}
          </form>
        </div>

        {activeCategory === 'notebooks' && loading && (
          <p>Cargando notebooks...</p>
        )}

        {activeCategory === 'notebooks' && error && (
          <p>Error al cargar notebooks: {error}</p>
        )}

        <div className="products-grid">
          {visibleProducts.map(product => (
            <div className="managed-product" key={product.id}>
              <ProductCard
                product={product}
                name={product.title}
                category={product.category}
                description={product.description}
                price={product.price}
                image={product.thumbnail}
              />

              <div className="product-actions">
                <button onClick={() => handleEdit(product)}>
                  EDITAR
                </button>

                <button onClick={() => handleDelete(product.id)}>
                  ELIMINAR
                </button>
              </div>
            </div>
          ))}
        </div>

        {!loading && visibleProducts.length === 0 && (
          <p>No hay productos en esta categoría.</p>
        )}
      </section>
    </main>
  )
}

export default Products
