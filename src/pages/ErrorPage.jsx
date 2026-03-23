import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function ErrorPage() {
  return (
    <Container>
      <div className="page-box text-center">
        <h1 className="page-title">404</h1>
        <p className="text-soft">
          La página que intentas visitar no existe.
        </p>

        <Button as={Link} to="/" variant="danger" className="netflix-btn mt-3">
          Volver al inicio
        </Button>
      </div>
    </Container>
  )
}

export default ErrorPage