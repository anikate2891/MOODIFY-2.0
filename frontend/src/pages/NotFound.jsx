import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      
      <h1 className="text-5xl font-bold mb-4">404</h1>
      
      <p className="text-gray-400 mb-6">
        Page not found
      </p>

      <button
        onClick={() => navigate('/')}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded"
      >
        Go Home
      </button>

    </div>
  )
}

export default NotFound