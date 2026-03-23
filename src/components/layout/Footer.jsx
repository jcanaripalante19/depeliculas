import { Container } from 'react-bootstrap'

function Footer() {
  return (
    <footer className="bg-black border-top border-dark mt-auto py-4">
      <Container>
        <div className="text-center text-secondary">
          <p className="mb-1 fw-semibold">depeliculas</p>
          <p className="mb-0">
            Catálogo de películas, favoritos, comentarios y valoraciones.
          </p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer