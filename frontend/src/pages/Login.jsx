import React, { useState, useContext } from 'react'
import { loginUser } from '../api/auth.api'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/authContext.jsx'

const Login = () => {
  const {setUser} = useContext(AuthContext)
  
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await loginUser({ email, password })
      setUser({ email }) // set user context
      navigate('/welcome') // success
  } catch (err) {
    console.log(err.response?.data?.message)
  }
}


  return (
    <div className="h-screen flex items-center justify-center bg-gray-900 text-white">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-2xl w-80 shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded bg-gray-700 outline-none"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 p-2 rounded bg-gray-700 outline-none"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-400">
            Register
          </a>
        </p>
      </form>
    </div>
  )
}

export default Login