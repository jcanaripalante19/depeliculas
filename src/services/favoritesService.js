import { ref, get, set, remove } from 'firebase/database'
import { db } from './firebase'

async function addFavorite(userId, movieId) {
  const favoriteRef = ref(db, `favorites/${userId}/${movieId}`)
  await set(favoriteRef, true)
}

async function removeFavorite(userId, movieId) {
  const favoriteRef = ref(db, `favorites/${userId}/${movieId}`)
  await remove(favoriteRef)
}

async function isFavorite(userId, movieId) {
  const favoriteRef = ref(db, `favorites/${userId}/${movieId}`)
  const snapshot = await get(favoriteRef)
  return snapshot.exists()
}

async function getUserFavoriteIds(userId) {
  const favoritesRef = ref(db, `favorites/${userId}`)
  const snapshot = await get(favoritesRef)

  if (!snapshot.exists()) {
    return []
  }

  const data = snapshot.val()
  return Object.keys(data)
}

export { addFavorite, removeFavorite, isFavorite, getUserFavoriteIds }