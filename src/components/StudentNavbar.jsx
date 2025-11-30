import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfileModal from './ProfileModal'
import { clearSession } from '../utils/localStorageUtils'
import defaultAvatar from '../assets/default-avatar.png'

export default function StudentNavbar({ profile, onProfileUpdate }) {
  const nav = useNavigate()
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)

  const handleLogout = () => {
    clearSession()
    nav('/')
  }

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <h1 className="text-xl font-semibold text-gray-800">
            Student Dashboard
          </h1>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Logout
            </button>

            <button
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center space-x-2 focus:outline-none"
            >
              <img
                src={profile?.profilePicture || defaultAvatar}
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-200"
              />
              <span className="text-sm text-gray-600">{profile?.name}</span>
            </button>
          </div>
        </div>
      </div>

      {isProfileModalOpen && (
        <ProfileModal
          profile={profile}
          onUpdate={onProfileUpdate}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </nav>
  )
}