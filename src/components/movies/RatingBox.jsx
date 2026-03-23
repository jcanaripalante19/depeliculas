import { useEffect, useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { useAuth } from '../../store/AuthContext'
import {
  saveRating,
  getMovieRatings,
  getUserRatingForMovie,
  calculateAverageRating,
} from '../../services/ratingsService'

function RatingBox({ movieId }) {
  const { user, isAuthenticated } = useAuth()

  const [selectedValue, setSelectedValue] = useState('5')
  const [averageRating, setAverageRating] = useState(0)
  const [ratingsCount, setRatingsCount] = useState(0)
  const [userRating, setUserRating] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    async function loadRatings() {
      try {
        setIsLoading(true)
        setErrorMessage('')
        setSuccessMessage('')

        const ratings = await getMovieRatings(movieId)
        setAverageRating(calculateAverageRating(ratings))
        setRatingsCount(ratings.length)

        if (isAuthenticated && user?.uid) {
          const existingUserRating = await getUserRatingForMovie(user.uid, movieId)

          if (existingUserRating) {
            setUserRating(existingUserRating.value)
            setSelectedValue(String(existingUserRating.value))
          } else {
            setUserRating(null)
            setSelectedValue('5')
          }
        } else {
          setUserRating(null)
          setSelectedValue('5')
        }
      } catch (error) {
        setErrorMessage('No se pudieron cargar las puntuaciones.')
      } finally {
        setIsLoading(false)
      }
    }

    if (movieId) {
      loadRatings()
    }
  }, [movieId, isAuthenticated, user])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!isAuthenticated || !user?.uid) {
      setErrorMessage('Debes iniciar sesión para puntuar esta película.')
      return
    }

    try {
      setIsSaving(true)
      setErrorMessage('')
      setSuccessMessage('')

      await saveRating(user.uid, movieId, Number(selectedValue))

      const ratings = await getMovieRatings(movieId)
      setAverageRating(calculateAverageRating(ratings))
      setRatingsCount(ratings.length)
      setUserRating(Number(selectedValue))
      setSuccessMessage('Tu puntuación se guardó correctamente.')
    } catch (error) {
      setErrorMessage('No se pudo guardar la puntuación.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="page-box mt-4">
      <h3 className="mb-3">Puntuación</h3>

      {isLoading ? (
        <p className="text-soft mb-0">Cargando puntuaciones...</p>
      ) : (
        <>
          <p className="text-soft mb-2">
            <strong>Media:</strong>{' '}
            {ratingsCount > 0 ? averageRating.toFixed(1) : 'Sin puntuaciones'}
          </p>

          <p className="text-soft mb-3">
            <strong>Total de votos:</strong> {ratingsCount}
          </p>

          {userRating !== null && (
            <p className="text-soft">
              <strong>Tu puntuación actual:</strong> {userRating}
            </p>
          )}

          {errorMessage && <Alert variant="warning">{errorMessage}</Alert>}
          {successMessage && <Alert variant="success">{successMessage}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Elige tu puntuación</Form.Label>
              <Form.Select
                value={selectedValue}
                onChange={(e) => setSelectedValue(e.target.value)}
                className="bg-dark text-white border-secondary"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </Form.Select>
            </Form.Group>

            <Button
              type="submit"
              variant="danger"
              className="netflix-btn"
              disabled={isSaving}
            >
              {isSaving ? 'Guardando...' : 'Guardar puntuación'}
            </Button>
          </Form>
        </>
      )}
    </div>
  )
}

export default RatingBox