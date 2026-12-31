
import './styles/home.css'
import './styles/header.css'
import './styles/mega-menu.css'
import './styles/cart.css'
import './styles/products.css'
import './styles/contact.css'
import './styles/product-detail.css'

import { Routes, Route } from 'react-router-dom'

import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <CartProvider>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Products />} />
        <Route path="/producto/:id" element={<ProductDetail />} />
        <Route path="/contacto" element={<Contact />} />
      </Routes>
    </CartProvider>
  )
}

export default App
