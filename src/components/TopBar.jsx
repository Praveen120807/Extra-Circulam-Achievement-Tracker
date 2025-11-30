import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession } from '../utils/localStorageUtils'

export default function TopBar({ profile, onProfileClick }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const nav = useNavigate()

  const handleLogout = () => {
    clearSession()
    nav('/')
  }

  const topBarStyle = {
    position: 'fixed',
    top: 0,
    left: 220, // offset for sidebar (updated)
    right: 0,
    height: 84,
    background: 'linear-gradient(180deg, var(--card-bg), var(--bg-2))',
    borderBottom: '1px solid rgba(11,17,36,0.06)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 28px',
    zIndex: 100,
    boxShadow: 'var(--shadow-2)'
  }

  const brandStyle = {
    fontSize: 20,
    fontWeight: 700,
    background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'var(--text-900)'
  }

  const profileContainerStyle = {
    position: 'relative'
  }

  const avatarWrapStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    cursor: 'pointer',
    padding: '6px 12px',
    borderRadius: 10,
    background: isHovered ? 'rgba(11,17,36,0.03)' : 'transparent',
    transition: 'background 0.14s ease'
  }

  const avatarStyle = {
    width: 44,
    height: 44,
    borderRadius: '50%',
    border: '2px solid var(--accent-1-alpha)',
    objectFit: 'cover',
    background: 'linear-gradient(135deg, var(--accent-1), var(--accent-2))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    color: 'white',
    fontWeight: 600
  }

  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: 8,
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius)',
    boxShadow: 'var(--shadow-1)',
    minWidth: 200,
    overflow: 'hidden',
    zIndex: 1000
  }

  const dropdownItemStyle = {
    padding: '12px 16px',
    cursor: 'pointer',
    borderBottom: '1px solid rgba(11,17,36,0.04)',
    transition: 'background 0.12s ease',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 8
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  return (
    <div style={topBarStyle}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <div style={brandStyle}>AchieveTrack</div>
        <div style={{ fontSize: 13, color: '#6b7280' }}>
          Track your journey, celebrate your wins
        </div>
      </div>

      <div style={profileContainerStyle}>
        <div 
          style={avatarWrapStyle}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {profile?.profilePicture ? (
            <img 
              src={profile.profilePicture} 
              alt="Profile" 
              style={avatarStyle}
            />
          ) : (
            <div style={avatarStyle}>
              {getInitials(profile?.name)}
            </div>
          )}
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2937' }}>
              {profile?.name || 'Student'}
            </div>
            <div style={{ fontSize: 12, color: '#6b7280' }}>
              {profile?.department || 'Department'}
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>▼</div>
        </div>

        {isDropdownOpen && (
          <>
            <div 
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 999
              }}
              onClick={() => setIsDropdownOpen(false)}
            />
            <div style={dropdownStyle}>
              <div 
                style={dropdownItemStyle}
                onClick={() => {
                  onProfileClick()
                  setIsDropdownOpen(false)
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#f9fafb'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <span>Edit Profile</span>
              </div>
              <div 
                style={{ ...dropdownItemStyle, borderBottom: 'none', color: '#dc2626' }}
                onClick={handleLogout}
                onMouseOver={(e) => e.currentTarget.style.background = '#fef2f2'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <span>Logout</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
