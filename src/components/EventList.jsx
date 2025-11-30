import React, { useState, useEffect } from 'react'
import { getSession, getApplicationForStudentEvent, addApplication, getApplicationsForEvent } from '../utils/localStorageUtils'

export default function EventList({ onUpdate }) {
  const [publicEvents, setPublicEvents] = useState([])
  const [joinedEvents, setJoinedEvents] = useState([])
  const [hoveredCard, setHoveredCard] = useState(null)
  const [session] = useState(getSession())
  const [justJoined, setJustJoined] = useState(null)

  useEffect(() => {
    if (session?.email) {
      loadEvents()
    }
  }, [session])

  const loadEvents = () => {
    const pub = JSON.parse(localStorage.getItem('publicEvents') || '[]')
    const joined = JSON.parse(localStorage.getItem(`studentEvents_${session.email}`) || '[]')
    setPublicEvents(pub.sort((a, b) => new Date(b.date) - new Date(a.date)))
    setJoinedEvents(joined)
    // load applications for quick lookup
    try {
      const apps = getApplicationsForEvent && getApplicationsForEvent()
      // we don't need to store all apps here, EventList will query per student/event when rendering
    } catch (e) {}
  }

  const isJoined = (eventId) => joinedEvents.some(e => e.id === eventId)

  const isApplied = (eventId) => !!getApplicationForStudentEvent(session.email, eventId)

  const applyEvent = (event) => {
    const existing = getApplicationForStudentEvent(session.email, event.id)
    if (existing) return
    const app = {
      id: 'app_' + Math.random().toString(36).slice(2,9),
      studentId: session.email,
      studentEmail: session.email,
      studentName: session.name || session.username || session.email,
      eventId: event.id,
      // store a useful category/value for matching achievements: prefer type/category, fall back to name
      eventCategory: event.type || event.category || event.name || '',
      timestamp: new Date().toISOString(),
      status: 'pending'
    }
    addApplication(app)
    // visual feedback
    setJustJoined(event.id)
    setTimeout(() => setJustJoined(null), 1600)
    loadEvents()
    onUpdate?.()
  }

  const joinEvent = (event) => {
    const existing = JSON.parse(localStorage.getItem(`studentEvents_${session.email}`) || '[]')
    if (existing.some(e => e.id === event.id)) return
    const joined = { ...event, role: 'Participant', joinedAt: new Date().toISOString() }
    const updated = [...existing, joined]
    localStorage.setItem(`studentEvents_${session.email}`, JSON.stringify(updated))
    
    // Show success feedback
    setJustJoined(event.id)
    setTimeout(() => setJustJoined(null), 2000)
    
    loadEvents()
    onUpdate?.()
  }

  // Editing/deleting removed: students cannot create or modify events

  const cardStyle = (id) => ({
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius)',
    padding: 18,
    boxShadow: 'var(--shadow-1)',
    transition: 'transform 0.14s ease, box-shadow 0.14s ease',
    transform: hoveredCard === id ? 'translateY(-4px)' : 'translateY(0)',
    ...(hoveredCard === id && { boxShadow: '0 16px 42px rgba(11,17,36,0.08)' })
  })

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: 20
  }

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12
  }

  const btnStyle = {
    padding: '6px 12px',
    borderRadius: 8,
    border: 'none',
    cursor: 'pointer',
    fontSize: 12,
    fontWeight: 600,
    transition: 'opacity 0.2s',
    background: 'transparent'
  }

  return (
    <div>
      {/* Available public events from admin */}
      {publicEvents.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 60, color: 'var(--muted)' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📅</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-700)', marginBottom: 8 }}>
            No Events Available Yet
          </div>
          <p style={{ fontSize: 14, margin: 0 }}>
            Check back later! The admin will post public events here for you to join.
          </p>
        </div>
      ) : (
        <div style={gridStyle}>
          {publicEvents.map(event => {
            const eventDate = new Date(event.date)
            const isUpcoming = eventDate >= new Date().setHours(0, 0, 0, 0)
            
            return (
            <div 
              key={event.id} 
              style={cardStyle(event.id)}
              onMouseEnter={() => setHoveredCard(event.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div style={headerStyle}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: '#1f2937' }}>
                      {event.name}
                    </div>
                    {isUpcoming && (
                      <span style={{ 
                        fontSize: 10, 
                        fontWeight: 700, 
                        color: '#059669', 
                        background: '#d1fae5',
                        padding: '4px 8px',
                        borderRadius: 6,
                        textTransform: 'uppercase'
                      }}>
                        Upcoming
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
                    {new Date(event.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {isJoined(event.id) ? (
                    <span style={{ ...btnStyle, background: 'rgba(5,150,105,0.06)', color: '#065f46', border: '1px solid rgba(5,150,105,0.12)', cursor: 'default', padding: '6px 10px', borderRadius: 8 }}>
                      ✓ Joined
                    </span>
                  ) : (
                    <button
                      onClick={() => joinEvent(event)}
                      style={{ 
                        ...btnStyle, 
                        background: justJoined === event.id ? 'rgba(14,165,164,0.06)' : 'var(--bg-1)', 
                        color: justJoined === event.id ? '#065f46' : 'var(--accent-1)', 
                        border: `1px solid ${justJoined === event.id ? 'rgba(5,150,105,0.12)' : 'rgba(31,75,107,0.08)'}`,
                        padding: '6px 12px',
                        borderRadius: 8
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '0.92'}
                      onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                      {justJoined === event.id ? '✓ Joined!' : 'Join'}
                    </button>
                  )}

                  {/* Apply button + status */}
                  {isApplied(event.id) ? (
                    (() => {
                      const a = getApplicationForStudentEvent(session.email, event.id)
                      const label = a?.status === 'approved' ? 'Approved' : a?.status === 'rejected' ? 'Rejected' : 'Pending'
                      const color = a?.status === 'approved' ? '#065f46' : a?.status === 'rejected' ? '#991b1b' : '#92400e'
                      return (
                        <span style={{ ...btnStyle, background: 'rgba(0,0,0,0.04)', color, border: '1px solid rgba(0,0,0,0.06)', padding: '6px 10px', borderRadius: 8 }}>
                          {label}
                        </span>
                      )
                    })()
                  ) : (
                    <button
                      onClick={() => applyEvent(event)}
                      style={{ 
                        ...btnStyle, 
                        background: 'transparent',
                        color: 'var(--accent-2)',
                        border: '1px solid rgba(31,75,107,0.08)',
                        padding: '6px 12px',
                        borderRadius: 8
                      }}
                      onMouseOver={(e) => e.target.style.opacity = '0.92'}
                      onMouseOut={(e) => e.target.style.opacity = '1'}
                    >
                      Apply
                    </button>
                  )}
                </div>
              </div>

              {/* Details chips */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {event.type && (<span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-2)', background: 'rgba(124,58,237,0.06)', padding: '6px 12px', borderRadius: 8 }}>{event.type}</span>)}
                {event.time && (<span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-1)', background: 'rgba(14,165,164,0.06)', padding: '6px 12px', borderRadius: 8 }}>{event.time}</span>)}
                {event.venue && (<span style={{ fontSize: 12, fontWeight: 600, color: '#065f46', background: 'rgba(16,185,129,0.06)', padding: '6px 12px', borderRadius: 8 }}>{event.venue}</span>)}
                {event.place && (<span style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent-3)', background: 'rgba(181,131,0,0.06)', padding: '6px 12px', borderRadius: 8 }}>{event.place}</span>)}
              </div>

              {event.description && (
                <p style={{ fontSize: 13, color: '#6b7280', lineHeight: 1.5, marginTop: 10 }}>
                  {event.description}
                </p>
              )}
            </div>
          )})}
        </div>
      )}
    </div>
  )
}