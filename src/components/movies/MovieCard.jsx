import { Card, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const imageSrc =
    movie.image && movie.image.trim() !== ''
      ? movie.image
      : 'https://via.placeholder.com/500x750?text=Sin+imagen'

  return (
    <Card className="h-100 bg-dark text-white border border-secondary shadow-sm overflow-hidden">
      <Card.Img
        variant="top"
        src={imageSrc}
        alt={movie.title}
        style={{ height: '320px', objectFit: 'cover' }}
      />

      <Card.Body className="d-flex flex-column">
        <Card.Title className="fw-bold">{movie.title}</Card.Title>

        <Card.Text className="text-light mb-2">
          {movie.category} · {movie.year}
        </Card.Text>

        <Card.Text className="text-secondary flex-grow-1">
          {movie.description}
        </Card.Text>

        <Button
          as={Link}
          to={`/pelicula/${movie.id}`}
          variant="danger"
          className="netflix-btn mt-3"
        >
          Ver detalle
        </Button>
      </Card.Body>
    </Card>
  )
}

export default MovieCard