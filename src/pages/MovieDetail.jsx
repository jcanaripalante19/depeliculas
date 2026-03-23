import { useEffect, useState } from 'react'
import { Container, Row, Col, Badge, Button, Spinner, Alert } from 'react-bootstrap'
import { useParams, Link } from 'react-router-dom'
import { getMovieById } from '../services/moviesService'
import { getMovieComments } from '../services/commentsService'
import FavoriteButton from '../components/movies/FavoriteButton'
import RatingBox from '../components/movies/RatingBox'
import CommentForm from '../components/movies/CommentForm'
import CommentList from '../components/movies/CommentList'

function MovieDetail() {
  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [comments, setComments] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingComments, setIsLoadingComments] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  async function loadComments(movieId) {
    try {
      setIsLoadingComments(true)
      const commentsData = await getMovieComments(movieId)
      setComments(commentsData)
    } catch (error) {
      console.error('Error al cargar comentarios:', error)
    } finally {
      setIsLoadingComments(false)
    }
  }

  useEffect(() => {
    async function loadMovie() {
      try {
        setIsLoading(true)
        setErrorMessage('')
        const movieData = await getMovieById(id)

        if (!movieData) {
          setErrorMessage('La película no existe.')
          setMovie(null)
          return
        }

        setMovie(movieData)
      } catch (error) {
        setErrorMessage('No se pudo cargar el detalle de la película.')
      } finally {
        setIsLoading(false)
      }
    }

    loadMovie()
    loadComments(id)
  }, [id])

  if (isLoading) {
    return (
      <Container>
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
          <p className="mt-3 mb-0 text-soft">Cargando detalle...</p>
        </div>
      </Container>
    )
  }

  if (errorMessage) {
    return (
      <Container>
        <Alert variant="danger">{errorMessage}</Alert>
        <Button as={Link} to="/" variant="danger" className="netflix-btn">
          Volver al catálogo
        </Button>
      </Container>
    )
  }

  return (
    <Container>
      <div className="page-box">
        <Row className="g-4 align-items-start">
          <Col md={4}>
            <img
              src={movie.image}
              alt={movie.title}
              className="rounded w-100"
              style={{ maxHeight: '650px', objectFit: 'cover' }}
            />
          </Col>

          <Col md={8}>
            <Badge bg="danger" className="mb-3">
              {movie.category}
            </Badge>

            <h1 className="page-title mb-3">{movie.title}</h1>

            <p className="text-soft mb-2">
              <strong>Año:</strong> {movie.year}
            </p>

            <p className="text-soft mb-4">
              <strong>Duración:</strong> {movie.duration} min
            </p>

            <p className="text-soft">{movie.description}</p>

            <div className="d-flex gap-2 flex-wrap mt-4">
              <Button as={Link} to="/" variant="danger" className="netflix-btn">
                Volver al catálogo
              </Button>
              <FavoriteButton movieId={movie.id} />
            </div>
          </Col>
        </Row>
      </div>

      <RatingBox movieId={movie.id} />

      <div className="page-box mt-4">
        <h3 className="mb-3">Comentarios</h3>

        <CommentForm
          movieId={movie.id}
          onCommentAdded={() => loadComments(movie.id)}
        />

        {isLoadingComments ? (
          <p className="text-soft mt-4 mb-0">Cargando comentarios...</p>
        ) : (
          <CommentList
            movieId={movie.id}
            comments={comments}
            onCommentAdded={() => loadComments(movie.id)}
          />
        )}
      </div>
    </Container>
  )
}

export default MovieDetail