import React, { useEffect, useState } from 'react'
import { getSession, getUsers, getAchievements, getApplicationsForEvent, getApplications, updateApplicationStatus, saveApplications, getAchievementsForStudent, deleteEventById, getApplicationsForEvent as _getAppsForEvent } from '../utils/localStorageUtils'

export default function AdminApplications({ events, refresh }) {
  const [selectedEventId, setSelectedEventId] = useState(events?.[0]?.id)
  const [applications, setApplications] = useState([])
  const [users] = useState(getUsers())
  const [achievements] = useState(getAchievements())
  const [sortBy, setSortBy] = useState('achievement') // 'achievement' | 'newest' | 'status'

  useEffect(() => {
    if (events && events.length && !selectedEventId) setSelectedEventId(events[0].id)
  }, [events])

  useEffect(() => loadApps(), [selectedEventId, events, sortBy])

  function loadApps(){
    if(!selectedEventId) { setApplications([]); return }
    const apps = getApplicationsForEvent(selectedEventId)
    // compute achievement counts per applicant
    const ev = (events||[]).find(e=>e.id===selectedEventId) || {}
    const eventMatchTerms = [ (ev.type||''), (ev.category||''), (ev.name||'') ].map(t=>String(t||'').toLowerCase()).filter(Boolean)

    const enriched = (apps||[]).map(a=>{
      const achCount = achievements.filter(ac => {
        if (ac.studentEmail !== a.studentEmail) return false
        const activity = String(ac.activity || ac.title || '').toLowerCase()
        const category = String(ac.category || '').toLowerCase()

        // match if achievement category equals any event term
        if (category && eventMatchTerms.some(t => t && category === t)) return true

        // match if activity/title contains any event term
        if (activity && eventMatchTerms.some(t => t && activity.includes(t))) return true

        return false
      }).length
      return { ...a, achievementCount: achCount }
    })

    // sort according to selected option
    enriched.sort((x,y)=>{
      if(sortBy === 'achievement') return (y.achievementCount - x.achievementCount)
      if(sortBy === 'newest') return new Date(y.timestamp) - new Date(x.timestamp)
      return 0
    })
    setApplications(enriched)
  }

  function handleApprove(app){
    updateApplicationStatus(app.id, 'approved')
    // add approved participant into the event record
    try{
      const pub = JSON.parse(localStorage.getItem('publicEvents')||'[]')
      const i = pub.findIndex(ev=>ev.id===app.eventId)
      if(i!==-1){
        pub[i].approvedParticipants = pub[i].approvedParticipants || []
        pub[i].approvedParticipants.push({ studentEmail: app.studentEmail, studentName: app.studentName, at: new Date().toISOString() })
        localStorage.setItem('publicEvents', JSON.stringify(pub))
      }
      // add to student's joined events list as well
      const key = `studentEvents_${app.studentEmail}`
      const arr = JSON.parse(localStorage.getItem(key)||'[]')
      const ev = pub.find(e=>e.id===app.eventId)
      if(ev && !arr.some(x=>x.id===ev.id)){
        arr.push({ ...ev, role: 'Participant', joinedAt: new Date().toISOString() })
        localStorage.setItem(key, JSON.stringify(arr))
      }
    }catch(e){console.error(e)}
    loadApps()
    refresh?.()
  }

  function handleReject(app){
    updateApplicationStatus(app.id, 'rejected')
    loadApps()
    refresh?.()
  }

  function handleDeleteEvent(eventId){
    if(!confirm('Delete this event and all related applications? This will not delete student accounts.')) return
    deleteEventById(eventId)
    setSelectedEventId(null)
    refresh?.()
  }

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>Event Applications</h2>
      <div style={{ display: 'flex', gap: 16, marginBottom: 12 }}>
        <div style={{ minWidth: 260 }}>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>Events</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {(events||[]).map(ev=> (
              <button key={ev.id} onClick={()=>setSelectedEventId(ev.id)} style={{ textAlign: 'left', padding: 10, borderRadius: 8, border: selectedEventId===ev.id ? '1px solid #c7d2fe':'1px solid #eef2ff', background: selectedEventId===ev.id? 'rgba(99,102,241,0.06)':'white' }}>
                <div style={{ fontWeight: 700 }}>{ev.name}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{ev.type || ev.category || ''} • {new Date(ev.date).toLocaleDateString()}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1 }}>
          {selectedEventId ? (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ fontSize: 16, fontWeight: 800 }}>Applications</div>
                  <div style={{ fontSize: 12, color: '#6b7280' }}>Sort by:</div>
                  <select value={sortBy} onChange={e=>{ setSortBy(e.target.value) }} style={{ padding: '6px 8px', borderRadius: 8, border: '1px solid #e6e9f2' }}>
                    <option value="achievement">Achievements (high → low)</option>
                    <option value="newest">Applied (newest)</option>
                  </select>
                </div>
                <div>
                  <button onClick={()=>handleDeleteEvent(selectedEventId)} style={{ background: '#fee2e2', color: '#991b1b', border: '1px solid #fee2e2', padding: '8px 12px', borderRadius: 8 }}>Delete Event</button>
                </div>
              </div>

              {applications.length === 0 ? (
                <div style={{ padding: 28, background: 'white', borderRadius: 8 }}>No applications for this event yet.</div>
              ) : (
                <div style={{ display: 'grid', gap: 8 }}>
                  {applications.map(a=> (
                    <div key={a.id} style={{ padding: 12, borderRadius: 8, background: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{a.studentName} <span style={{ fontSize: 12, color: '#6b7280' }}>({a.studentEmail})</span></div>
                        <div style={{ fontSize: 12, color: '#64748b' }}>{a.achievementCount} achievements in this category</div>
                        <div style={{ fontSize: 12, color: '#94a3b8' }}>Applied: {new Date(a.timestamp).toLocaleString()}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        {a.status !== 'approved' && <button onClick={()=>handleApprove(a)} style={{ background: '#dcfce7', color: '#166534', borderRadius: 8, padding: '8px 12px' }}>Approve</button>}
                        {a.status !== 'rejected' && <button onClick={()=>handleReject(a)} style={{ background: '#fee2e2', color: '#991b1b', borderRadius: 8, padding: '8px 12px' }}>Reject</button>}
                        <div style={{ alignSelf: 'center', fontSize: 13, color: a.status === 'approved' ? '#166534' : a.status === 'rejected' ? '#991b1b' : '#92400e', fontWeight: 700 }}>{a.status || 'pending'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div style={{ padding: 20, color: '#64748b' }}>Select an event to view applications</div>
          )}
        </div>
      </div>
    </div>
  )
}
