import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getSession } from '../utils/localStorageUtils'
import Sidebar from '../components/Sidebar'
import TopBar from '../components/TopBar'
import AchievementList from '../components/AchievementList'
import EventList from '../components/EventList'
import ProfileModal from '../components/ProfileModal'
import MotivationalBanner from '../components/MotivationalBanner'
import TaskManager from '../components/TaskManager'

export default function StudentDashboard(){
  const nav = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [profile, setProfile] = useState(null)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false)
  const [stats, setStats] = useState({
    totalAchievements: 0,
    joinedEvents: 0,
    totalPublic: 0
  })
  const [recentEvents, setRecentEvents] = useState([])

  useEffect(() => {
    const session = getSession()
    if (!session || session.role !== 'student') {
      nav('/student-login')
      return
    }

    // Load profile
    const profileData = localStorage.getItem(`studentProfile_${session.email}`)
    if (profileData) {
      setProfile(JSON.parse(profileData))
    } else {
      setProfile({ email: session.email, name: session.name || 'Student' })
    }

    // Load stats
    updateStats(session.email)
  }, [])

  const updateStats = (email) => {
    const achievements = JSON.parse(localStorage.getItem(`studentAchievements_${email}`) || '[]')
    const joined = JSON.parse(localStorage.getItem(`studentEvents_${email}`) || '[]')
    const publicEvents = JSON.parse(localStorage.getItem('publicEvents') || '[]')
    setStats({
      totalAchievements: achievements.length,
      joinedEvents: joined.length,
      totalPublic: publicEvents.length
    })

    // Recent events are the most recently JOINED events
    const sortedEvents = joined.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
    setRecentEvents(sortedEvents)
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab)
  }

  const handleProfileUpdate = (updatedProfile) => {
    setProfile(updatedProfile)
  }

  // Basic inline styles to avoid Tailwind dependency and keep layout constrained
  const pageStyle = { minHeight: '100vh', width: '100%', background: '#f8f9fb' }
  const mainWrapStyle = { 
    marginLeft: 240, // matches Sidebar width
    marginTop: 96, // matches updated TopBar height (was 70)
    padding: '24px 32px'
  }
  const gridStyle = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }

  return (
    <div style={pageStyle}>
      <Sidebar 
        activeTab={activeTab}
        onTabChange={handleTabChange}
        role="student"
      />

      <TopBar 
        profile={profile}
        onProfileClick={() => setIsProfileModalOpen(true)}
      />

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
                Welcome back, {profile?.name?.split(' ')[0] || 'Student'}!
              </h1>
              <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 32 }}>
                Here's your achievement overview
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
                    <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 8 }}>{stats.totalAchievements}</div>
                    <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>Total achievements earned</div>
                    <div style={{ 
                      fontSize: 13, 
                      opacity: 0.9, 
                      borderTop: '1px solid rgba(255,255,255,0.3)',
                      paddingTop: 12,
                      marginTop: 12
                    }}>
                      Click to view all →
                    </div>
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
                    <div style={{ fontSize: 56, fontWeight: 800, marginBottom: 8 }}>{stats.joinedEvents}</div>
                    <div style={{ fontSize: 14, opacity: 0.85, marginBottom: 12 }}>Events joined</div>
                    <div style={{ 
                      fontSize: 13, 
                      opacity: 0.9, 
                      borderTop: '1px solid rgba(255,255,255,0.3)',
                      paddingTop: 12,
                      marginTop: 12
                    }}>
                      Click to manage →
                    </div>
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

              <MotivationalBanner />

              <div style={{ marginTop: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
                  My Participation
                </h2>
                <div className="card">
                  {recentEvents.length > 0 ? (
                    <div>
                      <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 16 }}>
                        Recent events you've participated in
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {recentEvents.map(event => (
                          <div 
                            key={event.id}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '12px 16px',
                              background: 'linear-gradient(90deg, #f9fafb, #ffffff)',
                              borderRadius: 10,
                              border: '1px solid #e5e7eb'
                            }}
                          >
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2937', marginBottom: 4 }}>
                                {event.name}
                              </div>
                              <div style={{ fontSize: 12, color: '#6b7280' }}>
                                {new Date(event.date).toLocaleDateString('en-US', { 
                                  year: 'numeric', 
                                  month: 'short', 
                                  day: 'numeric' 
                                })}
                              </div>
                            </div>
                            <div style={{
                              padding: '4px 12px',
                              background: '#eef2ff',
                              color: '#4f46e5',
                              borderRadius: 6,
                              fontSize: 12,
                              fontWeight: 600
                            }}>
                              {event.role}
                            </div>
                          </div>
                        ))}
                      </div>
                      {stats.joinedEvents > 5 && (
                        <div style={{ 
                          marginTop: 16, 
                          textAlign: 'center',
                          fontSize: 13,
                          color: '#6b7280'
                        }}>
                          Showing 5 of {stats.joinedEvents} events. 
                          <button 
                            onClick={() => setActiveTab('events')}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#667eea',
                              fontWeight: 600,
                              cursor: 'pointer',
                              marginLeft: 4
                            }}
                          >
                            View all
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '40px 20px', color: '#9ca3af' }}>
                      <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 4 }}>No joined events yet</div>
                      <div style={{ fontSize: 13 }}>Browse public events and join to see them here</div>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ marginTop: 32 }}>
                <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>
                  Quick Stats
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
                  <div className="card">
                    <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 12 }}>
                      Keep adding achievements and events to track your academic journey!
                    </div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                      <div style={{ 
                        padding: '8px 16px', 
                        background: '#f0f9ff', 
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#0369a1'
                      }}>
                        Year: {profile?.year || 'Not set'}
                      </div>
                      <div style={{ 
                        padding: '8px 16px', 
                        background: '#f0fdf4', 
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#15803d'
                      }}>
                        Department: {profile?.department || 'Not set'}
                      </div>
                    </div>
                  </div>

                  <TaskManager />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'achievements' && (
            <AchievementList onUpdate={() => updateStats(profile.email)} />
          )}

          {activeTab === 'events' && (
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8, color: '#1f2937' }}>Available Public Events</h1>
              <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>Join events created by the admin. Once joined, they will appear in your participation records.</p>
              <EventList onUpdate={() => updateStats(profile.email)} />
            </div>
          )}

          {activeTab === 'participation' && (
            <div>
              <h1 style={{ 
                fontSize: 28, 
                fontWeight: 800, 
                marginBottom: 8,
                color: '#1f2937'
              }}>
                My Participation
              </h1>
              <p style={{ fontSize: 14, color: '#6b7280', marginBottom: 32 }}>
                All public events you've joined
              </p>

              {recentEvents.length > 0 ? (
                <div>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', 
                    gap: 20 
                  }}>
                    {JSON.parse(localStorage.getItem(`studentEvents_${profile?.email}`) || '[]')
                      .sort((a, b) => new Date(b.date) - new Date(a.date))
                      .map(event => (
                        <div 
                          key={event.id}
                          className="card"
                          style={{
                            background: 'linear-gradient(135deg, #ffffff, #f9fafb)',
                            borderRadius: 14,
                            padding: 20,
                            transition: 'transform 0.2s, box-shadow 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)'
                            e.currentTarget.style.boxShadow = '0 12px 30px rgba(2,6,23,0.12)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)'
                            e.currentTarget.style.boxShadow = '0 4px 20px rgba(2,6,23,0.06)'
                          }}
                        >
                          <div style={{ marginBottom: 12 }}>
                            <div style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', marginBottom: 8 }}>
                              {event.name}
                            </div>
                            <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 12 }}>
                              {new Date(event.date).toLocaleDateString('en-US', { 
                                weekday: 'long',
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                              })}
                            </div>
                          </div>
                          
                          <div style={{ marginBottom: 12 }}>
                            <div style={{
                              display: 'inline-block',
                              padding: '6px 12px',
                              background: '#eef2ff',
                              color: '#4f46e5',
                              borderRadius: 8,
                              fontSize: 12,
                              fontWeight: 600
                            }}>
                              Role: {event.role}
                            </div>
                          </div>

                          {event.remarks && (
                            <div style={{
                              padding: '12px',
                              background: '#f9fafb',
                              borderRadius: 8,
                              border: '1px solid #e5e7eb'
                            }}>
                              <div style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', marginBottom: 4, textTransform: 'uppercase' }}>
                                Remarks
                              </div>
                              <div style={{ fontSize: 13, color: '#374151', lineHeight: 1.5 }}>
                                {event.remarks}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>

                  <div style={{
                    marginTop: 24,
                    padding: 16,
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    borderRadius: 10,
                    color: 'white',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: 32, fontWeight: 800, marginBottom: 4 }}>
                      {stats.joinedEvents}
                    </div>
                    <div style={{ fontSize: 13, opacity: 0.95 }}>
                      Total Events Joined
                    </div>
                  </div>
                </div>
              ) : (
                <div className="card" style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#1f2937', marginBottom: 8 }}>
                    No participation records yet
                  </div>
                  <div style={{ fontSize: 14, color: '#6b7280', marginBottom: 24 }}>
                    Join public events to build your participation history
                  </div>
                  <button 
                    onClick={() => setActiveTab('events')}
                    className="btn-primary"
                  >
                    Browse Public Events
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {isProfileModalOpen && (
        <ProfileModal
          profile={profile}
          onUpdate={handleProfileUpdate}
          onClose={() => setIsProfileModalOpen(false)}
        />
      )}
    </div>
  )
}
