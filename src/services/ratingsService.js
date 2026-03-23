import { ref, get, set } from 'firebase/database'
import { db } from './firebase'

async function saveRating(userId, movieId, value) {
  const ratingRef = ref(db, `ratings/${movieId}/${userId}`)
  await set(ratingRef, { value })
}

async function getMovieRatings(movieId) {
  const ratingsRef = ref(db, `ratings/${movieId}`)
  const snapshot = await get(ratingsRef)

  if (!snapshot.exists()) {
    return []
  }

  const data = snapshot.val()

  return Object.keys(data).map((userId) => ({
    userId,
    ...data[userId],
  }))
}

async function getUserRatingForMovie(userId, movieId) {
  const ratingRef = ref(db, `ratings/${movieId}/${userId}`)
  const snapshot = await get(ratingRef)

  if (!snapshot.exists()) {
    return null
  }

  return snapshot.val()
}

function calculateAverageRating(ratings) {
  if (!ratings.length) {
    return 0
  }

  const total = ratings.reduce((acc, rating) => acc + Number(rating.value), 0)
  return total / ratings.length
}

export {
  saveRating,
  getMovieRatings,
  getUserRatingForMovie,
  calculateAverageRating,
}