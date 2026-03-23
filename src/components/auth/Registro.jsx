import { useState } from 'react'
import { Container, Form, Button, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../../services/authService'

function Registro() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setErrorMessage('')
    setSuccessMessage('')

    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMessage('Todos los campos son obligatorios.')
      return
    }

    if (password.trim().length < 6) {
      setErrorMessage('La contraseña debe tener al menos 6 caracteres.')
      return
    }

    try {
      setIsSubmitting(true)
      await registerUser(name.trim(), email.trim(), password.trim())
      setSuccessMessage('Cuenta creada correctamente.')
      setName('')
      setEmail('')
      setPassword('')

      setTimeout(() => {
        navigate('/')
      }, 1200)
    } catch (error) {
      setErrorMessage('No se pudo crear la cuenta. Revisa los datos e inténtalo otra vez.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Container>
      <div className="form-box">
        <h1 className="page-title text-center">Registro</h1>

        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
        {successMessage && <Alert variant="success">{successMessage}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="registerName">
            <Form.Label>Nombre de usuario</Form.Label>
            <Form.Control
              type="text"
              placeholder="Introduce tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="registerEmail">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              placeholder="Introduce tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="registerPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Crea una contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <div className="d-grid">
            <Button
              type="submit"
              variant="danger"
              className="netflix-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </div>
        </Form>

        <p className="text-soft text-center mt-4 mb-0">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" className="text-danger fw-semibold">
            Inicia sesión aquí
          </Link>
        </p>
      </div>
    </Container>
  )
}

export default Registro