import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import {AuthContext} from '../context/AuthContext'

const Hero = () => {
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <div className="h-screen flex bg-gray-900 text-white relative">
      
      {/* Logout Button */}
      <button
        onClick={async () => {
          await logout()
          navigate('/login')
        }}
        className="absolute top-4 right-4 bg-red-600 px-4 py-1 rounded"
      >
        Logout
      </button>

      {/* Left: Camera Section */}
      <div className="w-1/3 flex flex-col items-center justify-center border-r border-gray-700">
        <div className="w-56 h-56 bg-gray-700 flex items-center justify-center rounded-lg">
          Camera Feed
        </div>

        <button className="mt-6 bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded">
          Start Detection
        </button>
      </div>

      {/* Center: Mood Display */}
      <div className="w-1/3 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold mb-2">Your Mood</h2>
        <p className="text-2xl text-yellow-400">😊 Happy</p>
      </div>

      {/* Right: Songs Playlist */}
      <div className="w-1/3 p-6 border-l border-gray-700">
        <h3 className="text-xl font-semibold mb-4">Recommended Songs</h3>

        <ul className="space-y-3">
          <li className="bg-gray-800 p-3 rounded">Song 1</li>
          <li className="bg-gray-800 p-3 rounded">Song 2</li>
          <li className="bg-gray-800 p-3 rounded">Song 3</li>
        </ul>
      </div>

    </div>
  )
}

export default Hero