
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../services/productService'
import { peripheralProducts } from '../services/peripheralProducts'
import { pcProducts } from '../services/pcProducts'

const categories = [
  {
    number: '01',
    name: 'NOTEBOOKS',
    description: 'Potencia y rendimiento para cualquier desafío.',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
    type: 'notebooks',
  },
  {
    number: '02',
    name: 'PCs GAMER',
    description: 'Equipos preparados para llevar tu juego más lejos.',
    image:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85',
    type: 'pcs',
  },
  {
    number: '03',
    name: 'PERIFÉRICOS',
    description: 'Cada detalle cuenta. Elegí tu equipamiento.',
    image:
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85',
    type: 'perifericos',
  },
]

function getRandomProducts(products) {
  const shuffled = [...products].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 4)
}

function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([])

  useEffect(() => {
    async function loadFeaturedProducts() {
      try {
        const savedProducts = localStorage.getItem('clutch-products')

        let stock = []

        if (savedProducts) {
          stock = JSON.parse(savedProducts)
        } else {
          const apiProducts = await getProducts()
          stock = [...apiProducts, ...pcProducts, ...peripheralProducts]
        }

        setFeaturedProducts(getRandomProducts(stock))
      } catch (error) {
        console.error('Error al cargar productos destacados:', error)

        const fallbackStock = [...pcProducts, ...peripheralProducts]
        setFeaturedProducts(getRandomProducts(fallbackStock))
      }
    }

    loadFeaturedProducts()
  }, [])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(Number(price) || 0)
  }

  return (
    <main className="home-page">
      <div className="promo-bar">
        <span>CLUTCH / LEVEL UP YOUR GAME</span>
        <span className="promo-divider">✦</span>
        <span>ENCONTRÁ TU PRÓXIMO NIVEL</span>
      </div>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="hero-tag">
            <span className="hero-tag-line" />
            GAMING GEAR / LEVEL UP
          </p>

          <h1>
            ELEVÁ
            <br />
            TU <span>JUEGO.</span>
          </h1>

          <p className="hero-description">
            El equipamiento que buscás para llevar tu experiencia
            gamer al siguiente nivel. Elegí tu próximo upgrade.
          </p>

          <div className="hero-actions">
            <a href="#categorias" className="hero-secondary-button">
              DESCUBRIR MÁS
            </a>
          </div>
        </div>

        <div className="hero-side-label">
          <span>PERFORMANCE</span>
          <span>PRECISION</span>
          <span>EXPERIENCE</span>
        </div>

        <div className="hero-bottom">
          <span>BUILT FOR GAMERS</span>
          <span>01 — 03</span>
        </div>
      </section>

      <section className="home-categories" id="categorias">
        <div className="home-section-heading">
          <div>
            <p className="section-eyebrow">ENCONTRÁ TU EQUIPAMIENTO</p>
            <h2>EXPLORÁ POR <span>CATEGORÍA.</span></h2>
          </div>
        </div>

        <div className="category-showcase">
          {categories.map((category) => (
            <Link
              to={`/productos?categoria=${category.type}`}
              className="category-tile"
              key={category.number}
            >
              <img src={category.image} alt={category.name} />

              <div className="category-overlay" />

              <div className="category-number">{category.number}</div>

              <div className="category-content">
                <p>{category.description}</p>
                <h3>{category.name}</h3>
                <span className="category-explore">
                  EXPLORAR <span>↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <div className="home-section-heading">
          <div>
            <p className="section-eyebrow">SELECCIÓN CLUTCH</p>
            <h2>PRODUCTOS <span>DESTACADOS.</span></h2>
          </div>

          <Link to="/productos" className="text-link">
            DESCUBRIR PRODUCTOS ↗
          </Link>
        </div>

        <div className="featured-grid">
          {featuredProducts.map((product, index) => (
            <Link
              to={`/producto/${product.id}`}
              className="featured-card"
              key={product.id ?? `${product.title}-${index}`}
            >
              <div className="featured-image">
                <img
                  src={product.thumbnail || product.image}
                  alt={product.title || product.name}
                />

                <span className="featured-index">
                  0{index + 1}
                </span>

                <span className="featured-arrow">↗</span>
              </div>

              <div className="featured-info">
                <span>{product.category || 'CLUTCH GAMING'}</span>
                <h3>{product.title || product.name}</h3>
                <p>{product.description}</p>
                <strong className="featured-price">
                  {formatPrice(product.price)}
                </strong>
              </div>
            </Link>
          ))}
        </div>

        {featuredProducts.length === 0 && (
          <p className="featured-loading">
            CARGANDO PRODUCTOS DESTACADOS...
          </p>
        )}
      </section>

      <section className="clutch-manifesto">
        <div className="manifesto-decoration">C</div>

        <div className="manifesto-content">
          <p className="section-eyebrow">NO ES SOLO EQUIPAMIENTO</p>
          <h2>
            TU SETUP.
            <br />
            TUS REGLAS.
            <br />
            <span>TU NIVEL.</span>
          </h2>

          <p>
            Cada componente, cada movimiento y cada decisión forman
            parte de tu experiencia. Encontrá el equipamiento que
            acompaña tu manera de jugar.
          </p>

          <Link to="/productos" className="hero-button">
            ENCONTRÁ TU EQUIPO <span>↗</span>
          </Link>
        </div>
      </section>

      <section className="home-benefits">
        <div className="benefit-item">
          <span className="benefit-icon">✦</span>
          <div>
            <h3>EQUIPAMIENTO GAMER</h3>
            <p>Productos para mejorar tu experiencia.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">⌘</span>
          <div>
            <h3>VARIEDAD</h3>
            <p>Encontrá diferentes opciones en un solo lugar.</p>
          </div>
        </div>

        <div className="benefit-item">
          <span className="benefit-icon">↗</span>
          <div>
            <h3>SUBÍ DE NIVEL</h3>
            <p>Tu próximo upgrade empieza acá.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
