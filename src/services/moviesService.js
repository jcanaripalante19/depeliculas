import { ref, get } from 'firebase/database'
import { db } from './firebase'

async function getAllMovies() {
  const moviesRef = ref(db, 'movies')
  const snapshot = await get(moviesRef)

  if (!snapshot.exists()) {
    return []
  }

  const data = snapshot.val()

  return Object.keys(data).map((key) => ({
    id: key,
    ...data[key],
  }))
}

async function getMovieById(movieId) {
  const moviesRef = ref(db, `movies/${movieId}`)
  const snapshot = await get(moviesRef)

  if (!snapshot.exists()) {
    return null
  }

  return {
    id: movieId,
    ...snapshot.val(),
  }
}

export { getAllMovies, getMovieById }