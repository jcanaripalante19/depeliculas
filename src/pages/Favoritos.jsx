import { useEffect, useState } from 'react'
import { Container, Alert, Spinner } from 'react-bootstrap'
import { useAuth } from '../store/AuthContext'
import { getUserFavoriteIds } from '../services/favoritesService'
import { getAllMovies } from '../services/moviesService'
import MovieCard from '../components/movies/MovieCard'

function Favoritos() {
  const { user, isAuthenticated, isLoadingAuth } = useAuth()

  const [favoriteMovies, setFavoriteMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadFavorites() {
      if (isLoadingAuth) {
        return
      }

      if (!isAuthenticated || !user?.uid) {
        setFavoriteMovies([])
        setIsLoading(false)
        return
      }

      try {
        setIsLoading(true)
        setErrorMessage('')

        const favoriteIds = await getUserFavoriteIds(user.uid)
        const allMovies = await getAllMovies()

        const filteredFavorites = allMovies.filter((movie) =>
          favoriteIds.includes(movie.id)
        )

        setFavoriteMovies(filteredFavorites)
      } catch (error) {
        setErrorMessage('No se pudieron cargar tus favoritos.')
      } finally {
        setIsLoading(false)
      }
    }

    loadFavorites()
  }, [user, isAuthenticated, isLoadingAuth])

  if (isLoadingAuth || isLoading) {
    return (
      <Container>
        <div className="text-center py-5">
          <Spinner animation="border" variant="danger" />
          <p className="mt-3 mb-0 text-soft">Cargando favoritos...</p>
        </div>
      </Container>
    )
  }

  if (!isAuthenticated) {
    return (
      <Container>
        <div className="page-box">
          <h1 className="page-title">Mis favoritos</h1>
          <Alert variant="warning" className="mb-0">
            Debes iniciar sesión para ver tu lista de favoritos.
          </Alert>
        </div>
      </Container>
    )
  }

  if (errorMessage) {
    return (
      <Container>
        <div className="page-box">
          <h1 className="page-title">Mis favoritos</h1>
          <Alert variant="danger" className="mb-0">
            {errorMessage}
          </Alert>
        </div>
      </Container>
    )
  }

  return (
    <Container>
      <div className="page-box">
        <h1 className="page-title">Mis favoritos</h1>
        <p className="text-soft">
          Aquí se muestran las películas que has marcado como favoritas.
        </p>

        {favoriteMovies.length === 0 ? (
          <div className="empty-state mt-4">
            Aún no has agregado películas a favoritos.
          </div>
        ) : (
          <div className="movies-grid mt-4">
            {favoriteMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </div>
    </Container>
  )
}

export default Favoritos