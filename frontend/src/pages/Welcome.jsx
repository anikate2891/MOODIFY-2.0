import React from 'react'
import { useNavigate } from 'react-router-dom'

const Welcome = () => {
  const navigate = useNavigate()

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-900 text-white">
      
      <h1 className="text-3xl font-bold mb-4 text-center">
        Welcome to Moodify 🎵
      </h1>

      <p className="text-gray-400 mb-6 text-center">
        Discover music based on your mood
      </p>

      <button
        onClick={() => navigate('/hero')}
        className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded"
      >
        Get Started
      </button>

    </div>
  )
}

export default Welcome