import { useEffect, useMemo, useState } from 'react'
import MovieCard from './MovieCard'
import MovieFilter from './MovieFilter'
import { getAllMovies } from '../../services/moviesService'
import { Alert, Spinner } from 'react-bootstrap'

function Movies() {
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [moviesData, setMoviesData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadMovies() {
      try {
        setIsLoading(true)
        setErrorMessage('')
        const movies = await getAllMovies()
        setMoviesData(movies)
      } catch (error) {
        setErrorMessage('No se pudieron cargar las películas.')
      } finally {
        setIsLoading(false)
      }
    }

    loadMovies()
  }, [])

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(moviesData.map((movie) => movie.category))]
    return ['Todas', ...uniqueCategories]
  }, [moviesData])

  const filteredMovies =
    selectedCategory === 'Todas'
      ? moviesData
      : moviesData.filter((movie) => movie.category === selectedCategory)

  if (isLoading) {
    return (
      <div className="text-center py-4">
        <Spinner animation="border" variant="danger" />
        <p className="mt-3 mb-0 text-soft">Cargando películas...</p>
      </div>
    )
  }

  if (errorMessage) {
    return <Alert variant="danger">{errorMessage}</Alert>
  }

  return (
    <>
      <MovieFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onChangeCategory={setSelectedCategory}
      />

      {filteredMovies.length === 0 ? (
        <div className="empty-state">
          No hay películas disponibles para esta categoría.
        </div>
      ) : (
        <div className="movies-grid">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </>
  )
}

export default Movies