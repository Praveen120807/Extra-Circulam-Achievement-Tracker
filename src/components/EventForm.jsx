import React, { useState } from 'react'
import { getSession } from '../utils/localStorageUtils'

export default function EventForm({ onSubmit, editingEvent = null }) {
  const [form, setForm] = useState({
    name: editingEvent?.name || '',
    date: editingEvent?.date || '',
    role: editingEvent?.role || '',
    remarks: editingEvent?.remarks || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const session = getSession()
    if (!session) return

    const event = {
      id: editingEvent?.id || Date.now().toString(),
      ...form,
      studentEmail: session.email,
      createdAt: editingEvent?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    onSubmit(event)
    setForm({ name: '', date: '', role: '', remarks: '' })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const formStyle = {
    background: 'linear-gradient(180deg, #ffffff, #fbfbff)',
    padding: 20,
    borderRadius: 14,
    boxShadow: '0 12px 30px rgba(2,6,23,0.08)',
    marginBottom: 24
  }
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 16 }
  const fieldStyle = { display: 'flex', flexDirection: 'column', gap: 6 }
  const labelStyle = { fontSize: 13, fontWeight: 600, color: '#374151' }
  const inputStyle = { padding: 10, borderRadius: 10, border: '1px solid #e6e9f2', background: 'transparent', width: '100%', fontFamily: 'inherit' }
  const textareaStyle = { ...inputStyle, minHeight: 60, resize: 'vertical' }

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
        {editingEvent ? 'Edit Event' : 'Add New Event'}
      </h3>
      
      <div style={gridStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Event Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Event name"
            required
          />
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            style={inputStyle}
            required
          />
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Your Role</label>
          <input
            type="text"
            name="role"
            value={form.role}
            onChange={handleChange}
            style={inputStyle}
            placeholder="e.g., Participant, Organizer"
            required
          />
        </div>
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>Remarks</label>
        <textarea
          name="remarks"
          value={form.remarks}
          onChange={handleChange}
          style={textareaStyle}
          placeholder="Any additional notes"
        />
      </div>

      <div style={{ textAlign: 'right', marginTop: 16 }}>
        <button type="submit" className="btn-primary">
          {editingEvent ? 'Update Event' : 'Add Event'}
        </button>
      </div>
    </form>
  )
}