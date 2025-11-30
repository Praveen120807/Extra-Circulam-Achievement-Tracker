import React, { useState, useEffect } from 'react'
import { getSession } from '../utils/localStorageUtils'

export default function AchievementForm({ onSubmit, editingAchievement = null }) {
  const [form, setForm] = useState({
    title: editingAchievement?.title || '',
    description: editingAchievement?.description || '',
    date: editingAchievement?.date || '',
    award: editingAchievement?.award || ''
  })
  const [imageData, setImageData] = useState(editingAchievement?.image || null)

  useEffect(() => {
    // When editingAchievement changes, populate form fields and image
    if (editingAchievement) {
      setForm({
        title: editingAchievement.title || '',
        description: editingAchievement.description || '',
        date: editingAchievement.date || '',
        award: editingAchievement.award || ''
      })
      setImageData(editingAchievement.image || null)
    }
  }, [editingAchievement])

  const handleSubmit = (e) => {
    e.preventDefault()
    const session = getSession()
    if (!session) {
      console.error('No session found when submitting achievement')
      alert('You must be logged in to add an achievement.')
      return
    }

    const achievement = {
      id: editingAchievement?.id || Date.now().toString(),
      ...form,
      image: imageData || null,
      studentEmail: session.email,
      createdAt: editingAchievement?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    onSubmit(achievement)
    console.log('Submitted achievement:', achievement)
    setForm({ title: '', description: '', date: '', award: '' })
    setImageData(null)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) {
      setImageData(null)
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setImageData(reader.result)
    }
    reader.readAsDataURL(file)
  }

  const removeImage = () => setImageData(null)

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
  const textareaStyle = { ...inputStyle, minHeight: 80, resize: 'vertical' }

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16 }}>
        {editingAchievement ? 'Edit Achievement' : 'Add New Achievement'}
      </h3>
      
      <div style={gridStyle}>
        <div style={fieldStyle}>
          <label style={labelStyle}>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            style={inputStyle}
            placeholder="Achievement title"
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
      </div>

      <div style={{ ...fieldStyle, marginBottom: 16 }}>
        <label style={labelStyle}>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          style={textareaStyle}
          placeholder="Describe your achievement"
          required
        />
      </div>

      <div style={fieldStyle}>
        <label style={labelStyle}>Award/Recognition</label>
        <input
          type="text"
          name="award"
          value={form.award}
          onChange={handleChange}
          style={inputStyle}
          placeholder="e.g., First Place, Gold Medal, Certificate"
        />
      </div>

      <div style={{ ...fieldStyle, marginTop: 12, marginBottom: 6 }}>
        <label style={labelStyle}>Proof Photo (optional)</label>
        <input type="file" accept="image/*" onChange={handleImageChange} />

        {imageData && (
          <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={imageData} alt="preview" style={{ maxWidth: 160, maxHeight: 120, objectFit: 'cover', borderRadius: 8, border: '1px solid #e6e9f2' }} />
            <div>
              <button type="button" onClick={() => window.open(imageData, '_blank')} className="btn-secondary" style={{ marginRight: 8 }}>View</button>
              <button type="button" onClick={removeImage} className="btn-link">Remove</button>
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: 'right', marginTop: 16 }}>
        <button type="submit" className="btn-primary">
          {editingAchievement ? 'Update Achievement' : 'Add Achievement'}
        </button>
      </div>
    </form>
  )
}
