
import { Link } from 'react-router-dom'

function Home() {
  return (
    <main>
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

          <Link to="/productos" className="hero-button">
            EXPLORAR PRODUCTOS
          </Link>
        </div>
      </section>
    </main>
  )
}

export default Home
