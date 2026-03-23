import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from './firebase'

async function registerUser(name, email, password) {
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password
  )

  if (name) {
    await updateProfile(userCredential.user, {
      displayName: name,
    })
  }

  return userCredential.user
}

async function loginUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password)
  return userCredential.user
}

async function logoutUser() {
  await signOut(auth)
}

function observeAuthState(callback) {
  return onAuthStateChanged(auth, callback)
}

export { registerUser, loginUser, logoutUser, observeAuthState }