import './App.css'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Contacto from './pages/Contacto'
import AvisoLegal from './pages/AvisoLegal'
import Favoritos from './pages/Favoritos'
import MovieDetail from './pages/MovieDetail'
import ErrorPage from './pages/ErrorPage'
import Login from './components/auth/Login'
import Registro from './components/auth/Registro'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <div className="app-shell">
      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/aviso-legal" element={<AvisoLegal />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/pelicula/:id" element={<MovieDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  )
}

export default App