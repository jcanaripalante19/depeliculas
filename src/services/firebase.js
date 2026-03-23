import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: 'AIzaSyDkZpZ2rJ9wNLQDSKYU8-gvsSQuuMtkksA',
  authDomain: 'depeliculas-6ae1a.firebaseapp.com',
  databaseURL:
    'https://depeliculas-6ae1a-default-rtdb.europe-west1.firebasedatabase.app/',
  projectId: 'depeliculas-6ae1a',
  storageBucket: 'depeliculas-6ae1a.firebasestorage.app',
  messagingSenderId: '671047977216',
  appId: '1:671047977216:web:194a7ef7e70beb5c11cbe5',
}

const app = initializeApp(firebaseConfig)

const auth = getAuth(app)
const db = getDatabase(app)

export { app, auth, db }