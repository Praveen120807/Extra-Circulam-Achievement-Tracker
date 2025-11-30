import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession, getAchievements, updateAchievement, getUsers, clearSession } from '../utils/localStorageUtils'
import AdminEventForm from '../components/AdminEventForm'
import Sidebar from '../components/Sidebar'
import AdminApplications from '../components/AdminApplications'

export default function AdminDashboard(){
  const nav = useNavigate()
  const session = getSession()
  useEffect(()=>{ if(!session || session.role!=='admin') nav('/admin-login') },[])

  const [activeTab, setActiveTab] = useState('overview')
  const [list, setList] = useState([])
  const [events, setEvents] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(()=>{ 
    loadData()
  },[])

  function loadData(){
    setList(getAchievements())
    aggregateEvents()
  }

  function aggregateEvents(){
    const students = getUsers().filter(u=>u.role==='student')
    const allEvents = []

    try{
      const publicEvents = JSON.parse(localStorage.getItem('publicEvents')||'[]')
      publicEvents.forEach(ev => {
        // Count participants for this event
        let participantCount = 0
        const participantNames = []
        
        students.forEach(student => {
          try {
            const studentEvents = JSON.parse(localStorage.getItem(`studentEvents_${student.email}`)||'[]')
            const hasJoined = studentEvents.some(se => se.id === ev.id)
            if (hasJoined) {
              participantCount++
              participantNames.push(student.name || student.username)
            }
          } catch(e) {}
        })
        
        allEvents.push({ 
          ...ev, 
          participantCount,
          participantNames 
        })
      })
    }catch(e){}

    allEvents.sort((a,b)=> new Date(b.date) - new Date(a.date))
    setEvents(allEvents)
  }

  function handleAddEvent(eventData){
    try {
      if(eventData.isPublic){
        const key = 'publicEvents'
        const existing = JSON.parse(localStorage.getItem(key)||'[]')
        existing.push(eventData)
        localStorage.setItem(key, JSON.stringify(existing))
      } else if (eventData.studentEmail){
        const key = `studentEvents_${eventData.studentEmail}`
        const existing = JSON.parse(localStorage.getItem(key)||'[]')
        existing.push(eventData)
        localStorage.setItem(key, JSON.stringify(existing))
      }
      loadData()
    } catch(e){ console.error(e) }
  }

  function handleApprove(id){
    updateAchievement(id, { status: 'approved' })
    loadData()
  }

  function handleReject(id){
    updateAchievement(id, { status: 'rejected' })
    loadData()
  }

  const pendingAchievements = list.filter(a=> (a.status||'pending') === 'pending')
  const approvedAchievements = list.filter(a=> a.status === 'approved')
  const rejectedAchievements = list.filter(a=> a.status === 'rejected')
  const students = getUsers().filter(u=>u.role==='student')

  const filteredEvents = events.filter(ev=>{
    if(!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return ev.name?.toLowerCase().includes(term) || ev.studentName?.toLowerCase().includes(term) || ev.role?.toLowerCase().includes(term)
  })

  const filteredAchievements = list.filter(a=>{
    if(!searchTerm) return true
    const term = searchTerm.toLowerCase()
    return a.activity?.toLowerCase().includes(term) || a.title?.toLowerCase().includes(term) || a.studentName?.toLowerCase().includes(term) || a.description?.toLowerCase().includes(term)
  })

  const pageStyle = { minHeight: '100vh', width: '100%', background: '#f8f9fb' }
  const mainWrapStyle = { marginLeft: 240, marginTop: 96, padding: '24px 32px' }
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }

  const headerStyle = {
    position: 'fixed',
    top: 0,
    left: 240,
    right: 0,
    height: 96,
    background: 'linear-gradient(135deg, #ffffff, #f8f9fb)',
    borderBottom: '2px solid #e5e7eb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 32px',
    zIndex: 100,
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  }

  const projectNameStyle = {
    fontSize: 24,
    fontWeight: 800,
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  }

  const adminInfoStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 20
  }

  const adminNameStyle = {
    fontSize: 16,
    fontWeight: 600,
    color: '#374151'
  }

  const logoutBtnStyle = {
    padding: '10px 20px',
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: 'white',
    border: 'none',
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'transform 0.2s, box-shadow 0.2s'
  }

  return (
    <div style={pageStyle}>
      <Sidebar 
        activeTab={activeTab}
        onTabChange={setActiveTab}
        role="admin"
      />

      {/* Header */}
      <div style={headerStyle}>
        <div style={projectNameStyle}>AchieveTrack</div>
        <div style={adminInfoStyle}>
          <div style={adminNameStyle}>
            Admin: {session?.name || session?.username || 'Administrator'}
          </div>
          <button 
            style={logoutBtnStyle}
            onClick={() => { clearSession(); nav('/') }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={mainWrapStyle}>
        <main className="container">
          {activeTab === 'overview' && (
            <div>
              <h1 style={{ 
                fontSize: 32, 
                fontWeight: 800, 
                marginBottom: 8,
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Admin Dashboard
              </h1>
              <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 32 }}>
                Manage student achievements and events
              </p>

              <div style={gridStyle}>
                <div 
                  className="card" 
                  style={{ 
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onClick={() => setActiveTab('achievements')}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(102, 126, 234, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                  }}
                >
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: 18, marginBottom: 8, opacity: 0.9, fontWeight: 600 }}>ACHIEVEMENTS</div>
                    <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 8 }}>{list.length}</div>
                    <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 4 }}>Total submissions</div>
                    <div style={{ fontSize: 13, opacity: 0.75 }}>{pendingAchievements.length} pending review</div>
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: -30,
                    right: -30,
                    width: 180,
                    height: 180,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%'
                  }} />
                </div>

                <div 
                  className="card" 
                  style={{ 
                    background: 'linear-gradient(135deg, #f093fb, #f5576c)',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onClick={() => setActiveTab('events')}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(240, 147, 251, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                  }}
                >
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: 18, marginBottom: 8, opacity: 0.9, fontWeight: 600 }}>EVENTS</div>
                    <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 8 }}>{events.length}</div>
                    <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 4 }}>Total events tracked</div>
                    <div style={{ fontSize: 13, opacity: 0.75 }}>Click to add events</div>
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: -30,
                    right: -30,
                    width: 180,
                    height: 180,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%'
                  }} />
                </div>

                <div 
                  className="card" 
                  style={{ 
                    background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-8px)'
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(79, 172, 254, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                  }}
                >
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <div style={{ fontSize: 18, marginBottom: 8, opacity: 0.9, fontWeight: 600 }}>STUDENTS</div>
                    <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 8 }}>{students.length}</div>
                    <div style={{ fontSize: 14, opacity: 0.85 }}>Registered students</div>
                  </div>
                  <div style={{
                    position: 'absolute',
                    top: -30,
                    right: -30,
                    width: 180,
                    height: 180,
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%'
                  }} />
                </div>
              </div>

              {/* Recent Activity */}
              <div style={{ marginTop: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Recent Activity</h2>
                <div className="card" style={{ padding: 20 }}>
                  {list.length === 0 && events.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#9ca3af', padding: '40px 20px' }}>
                      No activity yet. Students will start submitting achievements and participating in events.
                    </div>
                  ) : (
                    <div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Latest Achievements</h3>
                      {list.slice(-5).reverse().map(a => (
                        <div key={a.id} style={{ padding: '12px 0', borderBottom: '1px solid #f1f5f9', display: 'flex', gap: 12, alignItems: 'center' }}>
                          {a.image && (
                            <img src={a.image} alt="proof" style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 6, border: '1px solid #e6e9f2' }} onClick={() => window.open(a.image, '_blank')} />
                          )}
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2937' }}>{a.activity || a.title}</div>
                            <div style={{ fontSize: 12, color: '#6b7280' }}>
                              {a.studentName} • {new Date(a.date).toLocaleDateString()} • 
                              <span style={{ 
                                marginLeft: 8, 
                                padding: '2px 8px', 
                                borderRadius: 4,
                                fontSize: 11,
                                fontWeight: 600,
                                background: (a.status||'pending')==='approved' ? '#dcfce7' : (a.status==='rejected' ? '#fee2e2' : '#fef3c7'),
                                color: (a.status||'pending')==='approved' ? '#166534' : (a.status==='rejected' ? '#991b1b' : '#92400e')
                              }}>
                                {a.status || 'pending'}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Student Achievements</h2>
              <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>
                Review and approve student submissions
              </p>

              {/* Search */}
              <div style={{ marginBottom: 24 }}>
                <input 
                  type="text"
                  placeholder="Search by student, activity, or description..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 12,
                    border: '1px solid #e5e7eb',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>

              {/* Achievements Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                {filteredAchievements.map(ach => {
                  const status = ach.status || 'pending'
                  const statusConfig = {
                    pending: { bg: '#fef3c7', text: '#92400e', border: '#f59e0b' },
                    approved: { bg: '#dcfce7', text: '#166534', border: '#22c55e' },
                    rejected: { bg: '#fee2e2', text: '#991b1b', border: '#ef4444' }
                  }
                  const config = statusConfig[status]

                  return (
                    <div key={ach.id} className="card" style={{
                      padding: 20,
                      borderLeft: `4px solid ${config.border}`,
                      background: `linear-gradient(135deg, white, ${config.bg})`,
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(2,6,23,0.12)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', flex: 1 }}>
                          {ach.activity || ach.title}
                        </div>
                        <div style={{
                          padding: '4px 10px',
                          borderRadius: 8,
                          fontSize: 11,
                          fontWeight: 700,
                          background: config.bg,
                          color: config.text,
                          textTransform: 'uppercase'
                        }}>
                          {status}
                        </div>
                      </div>
                      
                      <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
                        <span style={{ fontWeight: 600 }}>{ach.studentName}</span> • {ach.studentUsername}
                      </div>

                      <div style={{ fontSize: 14, color: '#374151', lineHeight: 1.6, marginBottom: 12 }}>
                        {ach.description}
                      </div>

                      {ach.image && (
                        <div style={{ marginBottom: 12 }}>
                          <img
                            src={ach.image}
                            alt="proof"
                            style={{ width: '100%', maxWidth: 360, maxHeight: 260, objectFit: 'cover', borderRadius: 8, cursor: 'pointer', border: '1px solid #e6e9f2' }}
                            onClick={() => window.open(ach.image, '_blank')}
                          />
                        </div>
                      )}

                      <div style={{ fontSize: 12, color: '#64748b', marginBottom: 16 }}>
                        {new Date(ach.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>

                      {status === 'pending' && (
                        <div style={{ display: 'flex', gap: 10 }}>
                          <button 
                            onClick={() => handleApprove(ach.id)}
                            className="btn-primary"
                            style={{ flex: 1, background: '#22c55e', fontSize: 13 }}
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleReject(ach.id)}
                            className="btn-danger"
                            style={{ flex: 1, fontSize: 13 }}
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {filteredAchievements.length === 0 && (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#9ca3af' }}>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>No achievements found</div>
                  <div style={{ fontSize: 14, marginTop: 8 }}>Students will submit their achievements here</div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'events' && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Event Management</h2>
                <p style={{ fontSize: 14, color: '#6b7280' }}>
                  Create public events and track all student participation
                </p>
              </div>

              {/* Total Events */}
              <div className="card" style={{ 
                padding: 24, 
                marginBottom: 24,
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <div style={{ fontSize: 14, opacity: 0.9, marginBottom: 6, fontWeight: 600 }}>Total Events</div>
                  <div style={{ fontSize: 42, fontWeight: 800 }}>{events.length}</div>
                </div>
                <div style={{ fontSize: 48, opacity: 0.3 }}>📅</div>
              </div>

              {/* Add Event Form */}
              <div className="card" style={{ 
                padding: 28, 
                marginBottom: 24,
                background: 'linear-gradient(to bottom, #ffffff, #f9fafb)',
                border: '1px solid #e5e7eb'
              }}>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 12,
                  marginBottom: 20,
                  paddingBottom: 16,
                  borderBottom: '2px solid #e5e7eb'
                }}>
                  <div style={{ 
                    width: 40, 
                    height: 40, 
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20
                  }}>
                    ➕
                  </div>
                  <div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', marginBottom: 2 }}>
                      Add New Event
                    </h3>
                    <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>
                      Create a public event for students to join
                    </p>
                  </div>
                </div>
                <AdminEventForm onSubmit={handleAddEvent} />
              </div>

              {/* Search Bar */}
              <div style={{ marginBottom: 24 }}>
                <input 
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: 10,
                    border: '1px solid #e5e7eb',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>

              {/* Events Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 20 }}>
                {filteredEvents.map(ev => {
                  const isPublic = ev.isPublic
                  
                  return (
                    <div key={ev.id + ev.studentEmail} className="card" style={{
                      padding: 20,
                      transition: 'transform 0.2s, box-shadow 0.2s'
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)'
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                    }}>
                      {/* Event Header */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 12 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', flex: 1 }}>
                          {ev.name}
                        </div>
                        {isPublic && (
                          <div style={{
                            padding: '4px 10px',
                            borderRadius: 6,
                            background: '#e0f2fe',
                            color: '#0369a1',
                            fontSize: 11,
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            marginLeft: 12
                          }}>
                            Public
                          </div>
                        )}
                      </div>

                      {/* Type */}
                      {ev.type && (
                        <div style={{
                          display: 'inline-block',
                          padding: '4px 10px',
                          borderRadius: 6,
                          background: '#f3f4f6',
                          color: '#374151',
                          fontSize: 12,
                          fontWeight: 600,
                          marginBottom: 12
                        }}>
                          {ev.type}
                        </div>
                      )}

                      {/* Student Info */}
                      {ev.studentName && (
                        <div style={{ 
                          fontSize: 13, 
                          color: '#6b7280',
                          marginBottom: 12,
                          padding: '8px 12px',
                          background: '#f9fafb',
                          borderRadius: 8
                        }}>
                          <span style={{ fontWeight: 600 }}>{ev.studentName}</span> • {ev.studentUsername}
                        </div>
                      )}

                      {/* Event Details */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12, fontSize: 13, color: '#374151' }}>
                        <div><span style={{ fontWeight: 600 }}>Date:</span> {new Date(ev.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
                        {ev.time && <div><span style={{ fontWeight: 600 }}>Time:</span> {ev.time}</div>}
                        {ev.venue && <div><span style={{ fontWeight: 600 }}>Venue:</span> {ev.venue}</div>}
                        {ev.place && <div><span style={{ fontWeight: 600 }}>Place:</span> {ev.place}</div>}
                      </div>

                      {/* Description */}
                      {ev.description && (
                        <div style={{
                          marginTop: 12,
                          padding: 12,
                          background: '#f9fafb',
                          borderRadius: 8,
                          fontSize: 13,
                          color: '#374151',
                          lineHeight: 1.6
                        }}>
                          {ev.description}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Empty State */}
              {filteredEvents.length === 0 && (
                <div className="card" style={{ textAlign: 'center', padding: '60px 20px', color: '#9ca3af' }}>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No events found</div>
                  <div style={{ fontSize: 14 }}>
                    {searchTerm ? 'Try adjusting your search' : 'Add your first event using the form above'}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'applications' && (
            <div>
              <AdminApplications events={events} refresh={loadData} />
            </div>
          )}

          {activeTab === 'participation' && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>Participated Users</h2>
                <p style={{ fontSize: 14, color: '#6b7280' }}>
                  Track student participation across all your public events
                </p>
              </div>

              {/* All Public Events with Participant Info */}
              {events.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '60px 20px', color: '#9ca3af' }}>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No public events yet</div>
                  <div style={{ fontSize: 14 }}>Create public events first to track student participation</div>
                </div>
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20 }}>
                  {events.map(ev => (
                    <div 
                      key={ev.id} 
                      className="card" 
                      style={{ 
                        padding: 24,
                        transition: 'transform 0.2s, box-shadow 0.2s'
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.transform = 'translateY(-4px)'
                        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.1)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.transform = 'translateY(0)'
                        e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                      }}
                    >
                      {/* Event Info */}
                      <div style={{ marginBottom: 16 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', marginBottom: 6 }}>
                          {ev.name}
                        </div>
                        <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>
                          {new Date(ev.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        {ev.type && (
                          <div style={{
                            display: 'inline-block',
                            padding: '4px 10px',
                            borderRadius: 6,
                            background: '#f3f4f6',
                            color: '#374151',
                            fontSize: 12,
                            fontWeight: 600
                          }}>
                            {ev.type}
                          </div>
                        )}
                      </div>

                      {/* Participant Count */}
                      <div style={{
                        padding: 16,
                        borderRadius: 10,
                        background: ev.participantCount > 0 ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#f9fafb',
                        color: ev.participantCount > 0 ? 'white' : '#6b7280',
                        textAlign: 'center'
                      }}>
                        <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>
                          {ev.participantCount || 0}
                        </div>
                        <div style={{ fontSize: 13, opacity: 0.9 }}>
                          {(ev.participantCount || 0) === 1 ? 'Student Joined' : 'Students Joined'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
