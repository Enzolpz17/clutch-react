
import { Link } from 'react-router-dom'

const categories = [
  {
    number: '01',
    name: 'NOTEBOOKS',
    description: 'Potencia y rendimiento para cualquier desafío.',
    image:
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '02',
    name: 'PCs GAMER',
    description: 'Equipos preparados para llevar tu juego más lejos.',
    image:
      'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=85',
  },
  {
    number: '03',
    name: 'PERIFÉRICOS',
    description: 'Cada detalle cuenta. Elegí tu equipamiento.',
    image:
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=900&q=85',
  },
]

const featuredProducts = [
  {
    name: 'GAMING SETUP',
    category: 'PERIFÉRICOS',
    description: 'Todo lo que necesitás para completar tu espacio.',
    image:
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'NEXT LEVEL',
    category: 'PC GAMER',
    description: 'Potencia, rendimiento y una experiencia superior.',
    image:
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?auto=format&fit=crop&w=900&q=85',
  },
  {
    name: 'YOUR GEAR',
    category: 'GAMING GEAR',
    description: 'Equipamiento pensado para acompañarte.',
    image:
      'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=900&q=85',
  },
]

function Home() {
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
            <Link to="/productos" className="hero-button">
              EXPLORAR PRODUCTOS <span>↗</span>
            </Link>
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

          <Link to="/productos" className="text-link">
            VER TODO EL CATÁLOGO ↗
          </Link>
        </div>

        <div className="category-showcase">
          {categories.map((category) => (
            <Link
              to="/productos"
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
            <h2>SUBÍ DE <span>NIVEL.</span></h2>
          </div>

          <Link to="/productos" className="text-link">
            DESCUBRIR PRODUCTOS ↗
          </Link>
        </div>

        <div className="featured-grid">
          {featuredProducts.map((product, index) => (
            <Link
              to="/productos"
              className="featured-card"
              key={product.name}
            >
              <div className="featured-image">
                <img src={product.image} alt={product.name} />
                <span className="featured-index">0{index + 1}</span>
                <span className="featured-arrow">↗</span>
              </div>

              <div className="featured-info">
                <span>{product.category}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </Link>
          ))}
        </div>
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
