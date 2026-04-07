import { Routes, Route } from 'react-router-dom'
import './App.css'
import { LoginForm } from './components/LoginForm'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Cart from './pages/Cart'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginForm />} />
      
      {/* Todas las rutas aquí adentro estarán protegidas */}
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
      </Route>
    </Routes>
  )
}

export default App
