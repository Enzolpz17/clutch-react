
import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <main className="contact-page">
      <section className="contact-section">
        <h2>CONTACTATE CON NOSOTROS</h2>

        <p>
          ¿Tenés alguna consulta? Completá el formulario
          y contanos en qué podemos ayudarte.
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Nombre</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Tu nombre"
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
            rows="5"
            required
          />

          <button type="submit">
            ENVIAR MENSAJE
          </button>

          {submitted && (
            <p>
              ¡Gracias por contactarte con CLUTCH!
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

export default Contact
