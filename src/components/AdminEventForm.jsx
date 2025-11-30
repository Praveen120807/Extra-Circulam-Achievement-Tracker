import React, { useState } from 'react'
import { getUsers } from '../utils/localStorageUtils'

export default function AdminEventForm({ onSubmit }) {
  // Public event form (no student participant selection)
  const [form, setForm] = useState({
    name: '',
    date: '',
    time: '',
    venue: '',
    place: '',
    type: '',
    description: ''
  })

  // Still load students in case future enhancement reintroduces participants
  const students = getUsers().filter(u => u.role === 'student')
  const eventTypes = ['Workshop', 'Seminar', 'Competition', 'Cultural', 'Sports', 'Technical', 'Conference', 'Hackathon', 'Festival', 'Other']

  const handleSubmit = (e) => {
    e.preventDefault()

    const event = {
      id: Date.now().toString(),
      ...form,
      // Public event – no student attached
      createdAt: new Date().toISOString(),
      isPublic: true
    }

    onSubmit(event)
    setForm({ name: '', date: '', time: '', venue: '', place: '', type: '', description: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const fieldStyle = { display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }
  const labelStyle = { fontSize: 13, fontWeight: 600, color: '#374151' }
  const inputStyle = { 
    padding: 10, 
    borderRadius: 10, 
    border: '1px solid #e5e7eb', 
    background: 'white', 
    width: '100%', 
    fontFamily: 'inherit',
    fontSize: 13
  }
  const textareaStyle = { ...inputStyle, minHeight: 70, resize: 'vertical' }

  return (
    <form onSubmit={handleSubmit} style={{
      maxWidth: 900,
      margin: '0 auto',
      background: 'white',
      padding: 40,
      borderRadius: 16,
      boxShadow: '0 4px 30px rgba(0,0,0,0.08)',
      border: '1px solid #e5e7eb'
    }}>
      {/* Form Header */}
      <div style={{ marginBottom: 32, textAlign: 'center' }}>
        <h2 style={{ 
          fontSize: 28, 
          fontWeight: 800, 
          color: '#1f2937',
          marginBottom: 8,
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Create New Event
        </h2>
        <p style={{ fontSize: 14, color: '#6b7280' }}>
          Fill in the details below to register a new event
        </p>
      </div>

      {/* Event Information Section */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#374151', marginBottom: 16, borderBottom: '2px solid #e5e7eb', paddingBottom: 8 }}>
          Event Information
        </h3>
        
        <div style={fieldStyle}>
          <label style={labelStyle}>Event Name *</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={{...inputStyle, fontSize: 15, padding: 12}}
            placeholder="Enter the full name of the event"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Event Type *</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              style={{...inputStyle, fontSize: 14, padding: 12}}
              required
            >
              <option value="">-- Select event category --</option>
              {eventTypes.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Date *</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              style={{...inputStyle, fontSize: 14, padding: 12}}
              required
            />
          </div>
        </div>
      </div>

      {/* Location & Timing Section */}
      <div style={{ marginBottom: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#374151', marginBottom: 16, borderBottom: '2px solid #e5e7eb', paddingBottom: 8 }}>
          Location & Timing
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          <div style={fieldStyle}>
            <label style={labelStyle}>Time *</label>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              style={{...inputStyle, fontSize: 14, padding: 12}}
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Venue *</label>
            <input
              type="text"
              name="venue"
              value={form.venue}
              onChange={handleChange}
              style={{...inputStyle, fontSize: 14, padding: 12}}
              placeholder="Hall/Auditorium name"
              required
            />
          </div>

          <div style={fieldStyle}>
            <label style={labelStyle}>Place *</label>
            <input
              type="text"
              name="place"
              value={form.place}
              onChange={handleChange}
              style={{...inputStyle, fontSize: 14, padding: 12}}
              placeholder="City/Campus"
              required
            />
          </div>
        </div>

        {/* Student participant removed per request – events are now public */}
      </div>

      {/* Description Section */}
      <div style={{ marginBottom: 32 }}>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: '#374151', marginBottom: 16, borderBottom: '2px solid #e5e7eb', paddingBottom: 8 }}>
          Event Description
        </h3>
        
        <div style={fieldStyle}>
          <label style={labelStyle}>Description *</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            style={{...textareaStyle, fontSize: 14, padding: 12, minHeight: 100}}
            placeholder="Provide a detailed description of the event, its objectives, and key highlights..."
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button type="submit" className="btn-primary" style={{ 
        width: '100%', 
        fontSize: 16, 
        fontWeight: 700,
        padding: 16,
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        border: 'none',
        color: 'white',
        borderRadius: 12,
        cursor: 'pointer',
        transition: 'transform 0.2s, box-shadow 0.2s'
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-2px)'
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
      }}>
        Create Event
      </button>
    </form>
  )
}
