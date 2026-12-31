
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })

    setSubmitted(false)
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError('Todos los campos son obligatorios.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Ingresá un correo electrónico válido.')
      return
    }

    setSubmitted(true)
    setError('')

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <main className="contact-page">
      <section className="contact-section">
        <p className="hero-tag">GAMING GEAR / LEVEL UP</p>

        <h2>CONTACTATE CON NOSOTROS</h2>

        <p className="contact-description">
          ¿Tenés alguna consulta? Completá el formulario
          y contanos en qué podemos ayudarte.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nombre completo</label>

          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Tu nombre"
            minLength="2"
            required
          />

          <label htmlFor="email">Correo electrónico</label>

          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tu@email.com"
            required
          />

          <label htmlFor="message">Mensaje</label>

          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Escribí tu consulta..."
            rows="6"
            minLength="10"
            required
          />

          {error && (
            <p className="contact-error">{error}</p>
          )}

          {submitted && (
            <p className="contact-success">
              ¡Gracias por contactarte con CLUTCH!
              Recibimos tu consulta.
            </p>
          )}

          <button type="submit">
            ENVIAR MENSAJE
          </button>
        </form>
      </section>
    </main>
  )
}

export default Contact
