
import './App.css'

function App() {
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
