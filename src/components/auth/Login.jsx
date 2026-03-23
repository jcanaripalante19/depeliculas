import { useState } from 'react'
import { Container, Form, Button, Alert } from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../../services/authService'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()

    setErrorMessage('')

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Debes completar correo y contraseña.')
      return
    }

    try {
      setIsSubmitting(true)
      await loginUser(email.trim(), password.trim())
      setEmail('')
      setPassword('')
      navigate('/')
    } catch (error) {
      setErrorMessage('No se pudo iniciar sesión. Verifica tus credenciales.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Container>
      <div className="form-box">
        <h1 className="page-title text-center">Iniciar sesión</h1>

        {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="loginEmail">
            <Form.Label>Correo electrónico</Form.Label>
            <Form.Control
              type="email"
              placeholder="Introduce tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-4" controlId="loginPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Introduce tu contraseña"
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
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>
          </div>
        </Form>

        <p className="text-soft text-center mt-4 mb-0">
          ¿No tienes cuenta?{' '}
          <Link to="/registro" className="text-danger fw-semibold">
            Regístrate aquí
          </Link>
        </p>
      </div>
    </Container>
  )
}

export default Login