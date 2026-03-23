import { ref, get, push, set } from 'firebase/database'
import { db } from './firebase'

async function addComment(movieId, commentData) {
  const commentsRef = ref(db, `comments/${movieId}`)
  const newCommentRef = push(commentsRef)

  await set(newCommentRef, commentData)

  return newCommentRef.key
}

async function getMovieComments(movieId) {
  const commentsRef = ref(db, `comments/${movieId}`)
  const snapshot = await get(commentsRef)

  if (!snapshot.exists()) {
    return []
  }

  const data = snapshot.val()

  return Object.keys(data)
    .map((key) => ({
      id: key,
      ...data[key],
    }))
    .sort((a, b) => a.createdAt - b.createdAt)
}

export { addComment, getMovieComments }