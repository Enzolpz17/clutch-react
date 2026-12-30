
import './App.css'
import ProductCard from './components/ProductCard'

function App() {
  const products = [
  {
    id: 1,
    name: 'Mouse Gamer Pro',
    category: 'Mouses',
    description: 'Precisión y velocidad para tus partidas.',
    price: 45000
  },
  {
    id: 2,
    name: 'Keyboard Mechanical',
    category: 'Teclados',
    description: 'Switches mecánicos y respuesta rápida.',
    price: 85000
  },
  {
    id: 3,
    name: 'Headset Gaming',
    category: 'Auriculares',
    description: 'Sonido envolvente y comodidad.',
    price: 65000
  }
]
  return (
    <main>
      <header className="header">
        <a href="/" className="logo">
          CLUTCH<span>.</span>
        </a>

        <nav className="navigation">
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#galeria">Galería</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#productos" className="header-button">
          Ver productos
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="hero-tag">GAMING GEAR / LEVEL UP</p>

          <h1>
            ELEVÁ
            <br />
            TU <span>JUEGO.</span>
          </h1>

          <p className="hero-description">
            Equipamiento gamer diseñado para quienes
            buscan llevar su experiencia al siguiente nivel.
          </p>

          <a href="#productos" className="hero-button">
            EXPLORAR PRODUCTOS
          </a>
        </div>
      </section>

      <section id="productos">
  <h2>PRODUCTOS DESTACADOS</h2>

  <div className="products-grid">
    {products.map((product) => (
      <ProductCard
        key={product.id}
        name={product.name}
        category={product.category}
        description={product.description}
        price={product.price}
      />
    ))}
  </div>
</section>

      <section id="galeria">
        <h2>GALERÍA</h2>
      </section>

      <section id="contacto">
        <h2>CONTACTO</h2>
      </section>
    </main>
  )
}

export default App
