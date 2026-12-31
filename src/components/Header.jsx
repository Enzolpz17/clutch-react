
import { NavLink, Link } from 'react-router-dom'

function Header() {
  return (
    <header className="header">
      <Link to="/" className="logo">
        CLUTCH<span>.</span>
      </Link>

      <nav className="navigation">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/contacto">Contacto</NavLink>
      </nav>

      <Link to="/productos" className="header-button">
        Ver productos
      </Link>
    </header>
  )
}

export default Header
