import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Hero from './pages/Hero'
import Login from './pages/Login'
import Register from './pages/Register'
import Welcome from './pages/Welcome'
import NotFound from './pages/NotFound'
import ProtectedRouter from './services/ProtectedRouter.jsx'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/welcome' element={<Welcome />} />
      <Route path='/register' element={<Register />} />
      <Route path='/hero' element={<ProtectedRouter><Hero /></ProtectedRouter>} />
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

export default App
