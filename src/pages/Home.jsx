import { Container } from 'react-bootstrap'
import Movies from '../components/movies/Movies'

function Home() {
  return (
    <Container>
      <section className="hero-box">
        <h1>Bienvenido a depeliculas</h1>
        <p>
          Descubre películas, filtra por categoría, consulta detalles,
          guarda tus favoritas y comparte tu opinión.
        </p>
      </section>

      <section>
        <h2 className="section-title">Catálogo de películas</h2>
        <Movies />
      </section>
    </Container>
  )
}

export default Home