
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const categories = [
  {
    name: 'Computadoras',
    icon: '▣',
    groups: [
      { title: 'PC GAMER', items: ['Ver todas', 'PC Gamer económicas', 'PC Gamer gama media', 'PC Gamer gama alta'] },
      { title: 'OTRAS COMPUTADORAS', items: ['Oficina y estudio', 'Diseño e IA', 'Mini PC'] },
    ],
  },
  {
    name: 'Notebooks',
    icon: '▱',
    groups: [
      { title: 'NOTEBOOKS', items: ['Ver todas', 'Notebooks Intel', 'Notebooks AMD'] },
      { title: 'ACCESORIOS', items: ['Mouse inalámbrico', 'Mouse pads', 'Mochilas'] },
      { title: 'ALMACENAMIENTO', items: ['Discos SSD', 'Discos externos', 'Memorias'] },
    ],
  },
  {
    name: 'PCs armadas',
    icon: '▦',
    groups: [
      { title: 'PCs ARMADAS', items: ['Ver todas', 'PC Gamer', 'PC para streaming', 'PC para diseño'] },
      { title: 'POR COMPONENTE', items: ['AMD Ryzen', 'Intel Core', 'NVIDIA GeForce'] },
    ],
  },
  {
    name: 'Componentes de PC',
    icon: '⚙',
    groups: [
      { title: 'MICROPROCESADORES', items: ['Ver todos', 'AMD', 'Intel', 'Socket AM4', 'Socket AM5'] },
      { title: 'MOTHERBOARDS', items: ['Ver todas', 'AM4', 'AM5', 'Intel'] },
      { title: 'PLACAS DE VIDEO', items: ['Ver todas', 'NVIDIA', 'AMD', 'Intel'] },
      { title: 'MEMORIAS RAM', items: ['Ver todas', 'DDR4', 'DDR5'] },
    ],
  },
  {
    name: 'Periféricos',
    icon: '⌖',
    groups: [
      { title: 'PERIFÉRICOS', items: ['Ver todos', 'Teclados', 'Mouse', 'Auriculares', 'Micrófonos'] },
      { title: 'GAMING GEAR', items: ['Mouse pads', 'Joysticks', 'Webcams'] },
    ],
  },
  {
    name: 'Monitores',
    icon: '▣',
    groups: [
      { title: 'MONITORES', items: ['Ver todos', 'Full HD', 'QHD', '4K', 'Ultrawide'] },
    ],
  },
  {
    name: 'Sillas y escritorios',
    icon: '▤',
    groups: [
      { title: 'SETUP', items: ['Ver todos', 'Sillas gamer', 'Escritorios', 'Soportes'] },
    ],
  },
  {
    name: 'Accesorios',
    icon: '◇',
    groups: [
      { title: 'ACCESORIOS', items: ['Ver todos', 'Cables', 'Adaptadores', 'Hubs USB', 'Iluminación'] },
    ],
  },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(0)
  const [cartOpen, setCartOpen] = useState(false)

  const {
    cart,
    cartCount,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart()

  const activeCategory = categories[selectedCategory]

  const formatPrice = price =>
    `US$ ${Number(price || 0).toLocaleString('es-AR')}`

  function closePanels() {
    setMenuOpen(false)
    setCartOpen(false)
  }

  function toggleMenu() {
    setMenuOpen(current => !current)
    setCartOpen(false)
  }

  function toggleCart() {
    setCartOpen(current => !current)
    setMenuOpen(false)
  }

  return (
    <>
      <header className="header">
        <Link to="/" className="logo" onClick={closePanels}>
          CLUTCH<span>.</span>
        </Link>

        <nav className={`navigation ${menuOpen ? 'navigation-open' : ''}`}>
          <NavLink to="/" end onClick={closePanels}>
            INICIO
          </NavLink>

          <button
            className={`nav-products-button ${menuOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
          >
            PRODUCTOS <span>⌄</span>
          </button>

          <NavLink to="/contacto" onClick={closePanels}>
            CONTACTO
          </NavLink>
        </nav>

        <div className="header-tools">
          <Link to="/productos" className="header-button">
            EXPLORAR TIENDA ↗
          </Link>

          <button
            className="cart-trigger"
            onClick={toggleCart}
            aria-label={`Abrir carrito, ${cartCount} productos`}
            aria-expanded={cartOpen}
          >
            <span className="cart-icon" aria-hidden="true">
              🛒
            </span>

            <span className="cart-label">CARRITO</span>

            <span className="cart-count">{cartCount}</span>
          </button>
        </div>

        <button
          className={`mobile-menu-button ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      {menuOpen && (
        <div
          className="mega-backdrop"
          onClick={() => setMenuOpen(false)}
        >
          <section
            className="mega-menu"
            onClick={event => event.stopPropagation()}
          >
            <div className="mega-sidebar">
              <div className="mega-sidebar-heading">
                <span>EXPLORÁ CLUTCH</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Cerrar menú"
                >
                  ×
                </button>
              </div>

              <Link
                to="/productos"
                className="mega-shortcut"
                onClick={closePanels}
              >
                ✦ OFERTAS Y PRODUCTOS
              </Link>

              <div className="mega-category-list">
                {categories.map((category, index) => (
                  <button
                    key={category.name}
                    className={`mega-category ${
                      selectedCategory === index ? 'selected' : ''
                    }`}
                    onMouseEnter={() => setSelectedCategory(index)}
                    onFocus={() => setSelectedCategory(index)}
                    onClick={() => setSelectedCategory(index)}
                  >
                    <span className="mega-category-icon">
                      {category.icon}
                    </span>

                    {category.name}

                    <span className="mega-chevron">›</span>
                  </button>
                ))}
              </div>

              <div className="mega-sidebar-footer">
                <span>CLUTCH / LEVEL UP YOUR GAME</span>
              </div>
            </div>

            <div className="mega-subcategories">
              <div className="mega-subcategories-heading">
                <span>{activeCategory.name}</span>

                <Link to="/productos" onClick={closePanels}>
                  VER CATÁLOGO ↗
                </Link>
              </div>

              <div className="mega-groups">
                {activeCategory.groups.map(group => (
                  <div className="mega-group" key={group.title}>
                    <h3>{group.title}</h3>

                    {group.items.map(item => (
                      <Link
                        to="/productos"
                        key={item}
                        onClick={closePanels}
                      >
                        {item}
                        <span>↗</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      )}

      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={event => event.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <p>CLUTCH / SHOPPING</p>
                <h2>
                  TU CARRITO <span>({cartCount})</span>
                </h2>
              </div>

              <button
                className="cart-close"
                onClick={() => setCartOpen(false)}
                aria-label="Cerrar carrito"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <span className="cart-empty-icon">🛒</span>

                <h3>TU CARRITO ESTÁ VACÍO</h3>

                <p>Tu próximo upgrade te está esperando.</p>

                <Link
                  to="/productos"
                  className="cart-continue"
                  onClick={closePanels}
                >
                  EXPLORAR PRODUCTOS ↗
                </Link>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <article className="cart-item" key={item.id}>
                      <div className="cart-item-image">
                        {item.thumbnail ? (
                          <img src={item.thumbnail} alt={item.title} />
                        ) : (
                          <span>CLUTCH</span>
                        )}
                      </div>

                      <div className="cart-item-info">
                        <h3>{item.title}</h3>

                        <strong>{formatPrice(item.price)}</strong>

                        <div className="cart-item-controls">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            aria-label={`Reducir cantidad de ${item.title}`}
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => increaseQuantity(item.id)}
                            aria-label={`Aumentar cantidad de ${item.title}`}
                          >
                            +
                          </button>

                          <button
                            className="cart-remove"
                            onClick={() => removeFromCart(item.id)}
                          >
                            ELIMINAR
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="cart-subtotal">
                    <span>SUBTOTAL</span>
                    <strong>{formatPrice(subtotal)}</strong>
                  </div>

                  <p>Los gastos de envío se calculan por separado.</p>

                  <button className="cart-checkout" disabled>
                    FINALIZAR COMPRA
                  </button>

                  <span className="cart-demo-note">
                    Próximamente: integración de compra y pagos.
                  </span>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </>
  )
}

export default Header
