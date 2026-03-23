import { Container, Nav, Navbar, Button } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../store/AuthContext'

function Header() {
  const navigate = useNavigate()
  const { user, isAuthenticated, logout } = useAuth()

  async function handleLogout() {
    try {
      await logout()
      navigate('/')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    }
  }

  return (
    <Navbar expand="lg" className="bg-black border-bottom border-dark sticky-top">
      <Container>
        <Navbar.Brand
          as={NavLink}
          to="/"
          className="text-danger fw-bold fs-3"
        >
          depeliculas
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" className="bg-light" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" className="text-white">
              Inicio
            </Nav.Link>
            <Nav.Link as={NavLink} to="/favoritos" className="text-white">
              Favoritos
            </Nav.Link>
            <Nav.Link as={NavLink} to="/contacto" className="text-white">
              Contacto
            </Nav.Link>
            <Nav.Link as={NavLink} to="/aviso-legal" className="text-white">
              Aviso legal
            </Nav.Link>
          </Nav>

          <Nav className="align-items-lg-center gap-lg-2">
            {isAuthenticated ? (
              <>
                <span className="text-light small me-lg-2">
                  {user?.displayName || user?.email}
                </span>
                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/login" className="text-white">
                  Iniciar sesión
                </Nav.Link>
                <Nav.Link as={NavLink} to="/registro" className="text-white">
                  Registro
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header