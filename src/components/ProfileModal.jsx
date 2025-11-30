import React, { useState } from 'react'
import { getSession } from '../utils/localStorageUtils'

export default function ProfileModal({ profile, onUpdate, onClose }) {
  const [form, setForm] = useState({
    name: profile?.name || '',
    email: profile?.email || '',
    department: profile?.department || '',
    year: profile?.year || '',
    profilePicture: profile?.profilePicture || ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setForm(prev => ({ ...prev, profilePicture: reader.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const session = getSession()
    if (!session) return

    // Save to localStorage
    const updatedProfile = { ...form }
    localStorage.setItem(`studentProfile_${session.email}`, JSON.stringify(updatedProfile))
    
    // Update parent component
    onUpdate(updatedProfile)
    onClose()
  }

  const overlayStyle = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(11,17,36,0.45)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    zIndex: 1000
  }

  const modalStyle = {
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius)',
    width: '100%',
    maxWidth: 480,
    boxShadow: 'var(--shadow-1)',
    maxHeight: '90vh',
    overflow: 'auto'
  }

  const headerStyle = {
    fontSize: 22,
    fontWeight: 700,
    marginBottom: 24,
    color: 'var(--text-900)'
  }

  const fieldStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    marginBottom: 16
  }

  const labelStyle = {
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-700)'
  }

  const inputStyle = {
    padding: 10,
    borderRadius: 8,
    border: '1px solid rgba(11,17,36,0.06)',
    background: 'transparent',
    width: '100%',
    fontFamily: 'inherit'
  }

  const btnStyle = {
    padding: '10px 20px',
    borderRadius: 10,
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: 600,
    transition: 'opacity 0.2s'
  }

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <div style={{ padding: 24 }}>
          <h2 style={headerStyle}>Edit Profile</h2>
          
          <form onSubmit={handleSubmit}>
            {/* Profile Picture */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
              <div style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: form.profilePicture ? `url(${form.profilePicture})` : 'linear-gradient(135deg, #667eea, #764ba2)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                marginBottom: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 48,
                color: 'white',
                fontWeight: 700
              }}>
                {!form.profilePicture && (form.name ? form.name.charAt(0).toUpperCase() : 'U')}
              </div>
              <label style={{
                padding: '6px 14px',
                background: '#eef2ff',
                color: '#4f46e5',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'opacity 0.2s'
              }}
              onMouseOver={(e) => e.target.style.opacity = '0.8'}
              onMouseOut={(e) => e.target.style.opacity = '1'}>
                Upload Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </label>
            </div>

            {/* Name */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                style={inputStyle}
                required
              />
            </div>

            {/* Email (readonly) */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Email</label>
              <input
                type="email"
                value={form.email}
                style={{ ...inputStyle, background: '#f9fafb', cursor: 'not-allowed' }}
                readOnly
              />
            </div>

            {/* Department */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Department</label>
              <input
                type="text"
                name="department"
                value={form.department}
                onChange={handleChange}
                style={inputStyle}
                placeholder="e.g., Computer Science"
              />
            </div>

            {/* Year */}
            <div style={fieldStyle}>
              <label style={labelStyle}>Year</label>
              <select
                name="year"
                value={form.year}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="">Select Year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 24 }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  ...btnStyle,
                  background: 'transparent',
                  color: '#6b7280'
                }}
                onMouseOver={(e) => e.target.style.opacity = '0.7'}
                onMouseOut={(e) => e.target.style.opacity = '1'}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '10px 20px', fontSize: 14 }}
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}