import { useEffect, useState } from 'react'
import { Button, Alert } from 'react-bootstrap'
import { useAuth } from '../../store/AuthContext'
import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from '../../services/favoritesService'

function FavoriteButton({ movieId }) {
  const { user, isAuthenticated } = useAuth()

  const [favorite, setFavorite] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function checkFavorite() {
      if (!isAuthenticated || !user?.uid || !movieId) {
        setFavorite(false)
        return
      }

      try {
        setErrorMessage('')
        const result = await isFavorite(user.uid, movieId)
        setFavorite(result)
      } catch (error) {
        setErrorMessage('No se pudo comprobar favoritos.')
      }
    }

    checkFavorite()
  }, [isAuthenticated, user, movieId])

  async function handleToggleFavorite() {
    if (!isAuthenticated || !user?.uid) {
      setErrorMessage('Debes iniciar sesión para guardar favoritos.')
      return
    }

    try {
      setIsLoading(true)
      setErrorMessage('')

      if (favorite) {
        await removeFavorite(user.uid, movieId)
        setFavorite(false)
      } else {
        await addFavorite(user.uid, movieId)
        setFavorite(true)
      }
    } catch (error) {
      setErrorMessage('No se pudo actualizar favoritos.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {errorMessage && (
        <Alert variant="warning" className="mt-3 mb-0">
          {errorMessage}
        </Alert>
      )}

      <Button
        variant={favorite ? 'light' : 'outline-light'}
        onClick={handleToggleFavorite}
        disabled={isLoading}
      >
        {isLoading
          ? 'Procesando...'
          : favorite
          ? 'Quitar de favoritos'
          : 'Añadir a favoritos'}
      </Button>
    </>
  )
}

export default FavoriteButton