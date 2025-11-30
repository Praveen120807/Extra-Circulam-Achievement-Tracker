import React, { useState, useEffect } from 'react'
import AchievementForm from './AchievementForm'
import { getSession } from '../utils/localStorageUtils'

export default function AchievementList({ onUpdate }) {
  const [achievements, setAchievements] = useState([])
  const [editingAchievement, setEditingAchievement] = useState(null)
  const [session] = useState(getSession())

  useEffect(() => {
    if (session?.email) {
      loadAchievements()
    }
  }, [session])

  const loadAchievements = () => {
    const data = JSON.parse(
      localStorage.getItem(`studentAchievements_${session.email}`) || '[]'
    )
    setAchievements(data.sort((a, b) => new Date(b.date) - new Date(a.date)))
  }

  const handleSubmit = (achievement) => {
    console.log('AchievementList.handleSubmit called', { achievement })
    const existingData = JSON.parse(
      localStorage.getItem(`studentAchievements_${session.email}`) || '[]'
    )

    let updatedData
    if (editingAchievement) {
      updatedData = existingData.map(item => 
        item.id === achievement.id ? achievement : item
      )
    } else {
      updatedData = [...existingData, achievement]
    }

    // Save to student-specific storage (handle quota/errors)
    try {
      localStorage.setItem(
        `studentAchievements_${session.email}`,
        JSON.stringify(updatedData)
      )
    } catch (e) {
      console.error('Failed to save student achievement:', e)
      alert('Failed to save achievement locally. Image may be too large for storage.')
      return
    }

    // Also save to global achievements for admin
    const globalAchievements = JSON.parse(localStorage.getItem('sea_achievements') || '[]')
    
    if (editingAchievement) {
      // Update existing achievement in global storage
      const globalIndex = globalAchievements.findIndex(a => a.id === achievement.id)
      if (globalIndex !== -1) {
        globalAchievements[globalIndex] = achievement
      }
    } else {
      // Add new achievement to global storage
      globalAchievements.push(achievement)
    }
    
    try {
      localStorage.setItem('sea_achievements', JSON.stringify(globalAchievements))
    } catch (e) {
      // If global save fails, at least keep student copy and warn
      console.error('Failed to save to global achievements:', e)
      alert('Saved achievement locally, but failed to update global list (storage full).')
    }

    loadAchievements()
    setEditingAchievement(null)
    onUpdate?.()
  }

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this achievement?')) return

    // Remove from student-specific storage
    const updatedData = achievements.filter(item => item.id !== id)
    localStorage.setItem(
      `studentAchievements_${session.email}`, 
      JSON.stringify(updatedData)
    )
    
    // Also remove from global achievements
    const globalAchievements = JSON.parse(localStorage.getItem('sea_achievements') || '[]')
    const updatedGlobal = globalAchievements.filter(item => item.id !== id)
    localStorage.setItem('sea_achievements', JSON.stringify(updatedGlobal))
    
    loadAchievements()
    onUpdate?.()
  }

  const handleEdit = (achievement) => {
    setEditingAchievement(achievement)
  }

  const cardStyle = {
    background: 'var(--card-bg)',
    padding: 16,
    borderRadius: 'var(--radius)',
    boxShadow: 'var(--shadow-1)',
    transition: 'transform 0.14s ease, box-shadow 0.14s ease'
  }
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }
  const headerStyle = { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }
  const btnStyle = { background: 'transparent', border: 0, cursor: 'pointer', fontSize: 13, fontWeight: 600, padding: '6px 8px' }

  return (
    <div>
      <AchievementForm 
        onSubmit={handleSubmit} 
        editingAchievement={editingAchievement}
      />

      <div style={gridStyle}>
        {achievements.map(achievement => (
          <div key={achievement.id} style={cardStyle} onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 18px 42px rgba(11,17,36,0.08)'; }} onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-1)'; }}>
            <div style={headerStyle}>
              <h4 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{achievement.title}</h4>
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => handleEdit(achievement)} style={{ ...btnStyle, color: 'var(--accent-2)' }}>
                  Edit
                </button>
                <button onClick={() => handleDelete(achievement.id)} style={{ ...btnStyle, color: 'var(--error)' }}>
                  Delete
                </button>
              </div>
            </div>

            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
              {new Date(achievement.date).toLocaleDateString()}
            </p>
            
            <p style={{ fontSize: 14, color: 'var(--text-700)', marginBottom: 8 }}>{achievement.description}</p>
            
            {achievement.image && (
              <div style={{ marginBottom: 8 }}>
                <img
                  src={achievement.image}
                  alt="proof"
                  style={{ width: '100%', maxWidth: 320, maxHeight: 220, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: '1px solid #e6e9f2' }}
                  onClick={() => window.open(achievement.image, '_blank')}
                />
              </div>
            )}

            {achievement.award && (
              <p style={{ fontSize: 13, color: '#059669', fontWeight: 600 }}>
                Award: {achievement.award}
              </p>
            )}
          </div>
        ))}

        {achievements.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
            No achievements added yet. Add your first achievement above!
          </div>
        )}
      </div>
    </div>
  )
}
