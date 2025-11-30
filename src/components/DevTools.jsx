import React, { useState, useEffect } from 'react'
import { getUsers, resetUserPassword, saveUsers, saveAchievements } from '../utils/localStorageUtils'

export default function DevTools() {
  const [users, setUsers] = useState([])
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('student')
  const [newPass, setNewPass] = useState('')
  const [msg, setMsg] = useState('')
  const [seeded, setSeeded] = useState(() => !!localStorage.getItem('demo_seeded'))

  useEffect(() => {
    setUsers(getUsers())
  }, [])

  const handleReset = (e) => {
    e.preventDefault()
    if (!email || !newPass) return setMsg('Please provide email and new password')
    const ok = resetUserPassword(email, role, newPass)
    if (ok) {
      setMsg('Password reset successfully')
      setUsers(getUsers())
    } else {
      setMsg('Failed to reset password (user not found)')
    }
  }

  const seedDemo = () => {
    const existing = getUsers()
    const demoStudents = [
      { email: 'alice@student.com', password: 'pass123', role: 'student', name: 'Alice' },
      { email: 'bob@student.com', password: 'pass123', role: 'student', name: 'Bob' },
      { email: 'carol@student.com', password: 'pass123', role: 'student', name: 'Carol' }
    ]

    // add demo users if missing
    demoStudents.forEach(s => {
      if (!existing.find(u => u.email.toLowerCase() === s.email.toLowerCase() && u.role === s.role)) {
        existing.push({ ...s, createdAt: new Date().toISOString() })
      }
    })
    saveUsers(existing)

    // demo achievements
    const achievements = [
      { id: 'ach1', studentEmail: 'alice@student.com', studentName: 'Alice', activity: 'Won Chess Tournament', category: 'sports', date: new Date().toISOString(), status: 'approved' },
      { id: 'ach2', studentEmail: 'alice@student.com', studentName: 'Alice', activity: 'Participated in Chess Club', category: 'sports', date: new Date().toISOString(), status: 'approved' },
      { id: 'ach3', studentEmail: 'bob@student.com', studentName: 'Bob', activity: 'Won Coding Contest', category: 'tech', date: new Date().toISOString(), status: 'approved' },
      { id: 'ach4', studentEmail: 'carol@student.com', studentName: 'Carol', activity: 'Third place Chess', category: 'sports', date: new Date().toISOString(), status: 'approved' }
    ]
    saveAchievements(achievements)

    // demo public events
    const pubEvents = [
      { id: 'ev1', name: 'Chess', type: 'Sports', category: 'sports', date: new Date(Date.now()+86400000).toISOString(), description: 'Inter-school chess event' },
      { id: 'ev2', name: 'Hackathon', type: 'Tech', category: 'tech', date: new Date(Date.now()+172800000).toISOString(), description: '24 hour coding hack' }
    ]
    localStorage.setItem('publicEvents', JSON.stringify(pubEvents))

    // demo applications
    const apps = [
      { id: 'app_a1', studentEmail: 'alice@student.com', studentName: 'Alice', eventId: 'ev1', eventCategory: 'sports', timestamp: new Date().toISOString(), status: 'pending' },
      { id: 'app_b1', studentEmail: 'bob@student.com', studentName: 'Bob', eventId: 'ev1', eventCategory: 'sports', timestamp: new Date().toISOString(), status: 'pending' },
      { id: 'app_c1', studentEmail: 'carol@student.com', studentName: 'Carol', eventId: 'ev1', eventCategory: 'sports', timestamp: new Date().toISOString(), status: 'pending' }
    ]
    localStorage.setItem('event_applications', JSON.stringify(apps))

    // store a demo marker so it can be cleared later
    localStorage.setItem('demo_seeded', JSON.stringify({ users: demoStudents.map(s=>s.email), events: pubEvents.map(e=>e.id), applications: apps.map(a=>a.id), achievements: achievements.map(a=>a.id) }))
    setSeeded(true)
    setUsers(getUsers())
    setMsg('Demo data seeded. Login with alice|bob|carol using password pass123')
  }

  const clearDemo = () => {
    const marker = JSON.parse(localStorage.getItem('demo_seeded') || '{}')
    // remove public events and applications created
    try{
      if (marker.events) {
        const pub = JSON.parse(localStorage.getItem('publicEvents')||'[]')
        const nextPub = pub.filter(ev => !marker.events.includes(ev.id))
        localStorage.setItem('publicEvents', JSON.stringify(nextPub))
      }
      if (marker.applications) {
        const apps = JSON.parse(localStorage.getItem('event_applications')||'[]')
        const nextApps = apps.filter(a => !marker.applications.includes(a.id))
        localStorage.setItem('event_applications', JSON.stringify(nextApps))
      }
      if (marker.achievements) {
        const ach = JSON.parse(localStorage.getItem('sea_achievements')||'[]')
        const next = ach.filter(a => !marker.achievements.includes(a.id))
        localStorage.setItem('sea_achievements', JSON.stringify(next))
      }
    }catch(e){console.error(e)}
    localStorage.removeItem('demo_seeded')
    setSeeded(false)
    setUsers(getUsers())
    setMsg('Demo data cleared (events, applications, achievements).')
  }

  return (
    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded">
      <h4 className="font-semibold mb-2">Dev Tools (visible with ?dev=true)</h4>
      <form onSubmit={handleReset} className="flex flex-col sm:flex-row sm:items-end gap-2">
        <div className="flex-1">
          <label className="block text-xs text-gray-600">Email</label>
          <input className="w-full p-2 border rounded" value={email} onChange={e=>setEmail(e.target.value)} placeholder="user@example.com" />
        </div>
        <div>
          <label className="block text-xs text-gray-600">Role</label>
          <select className="p-2 border rounded" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="student">student</option>
            <option value="admin">admin</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-gray-600">New Password</label>
          <input className="p-2 border rounded" value={newPass} onChange={e=>setNewPass(e.target.value)} placeholder="newpass123" />
        </div>
        <div>
          <button className="px-3 py-2 bg-blue-600 text-white rounded" type="submit">Reset</button>
        </div>
      </form>

      {msg && <div className="mt-2 text-sm">{msg}</div>}

      <div className="mt-3 flex gap-2">
        <button className="px-3 py-2 bg-green-600 text-white rounded" onClick={seedDemo}>Seed Demo Data</button>
        <button className="px-3 py-2 bg-red-500 text-white rounded" onClick={clearDemo} disabled={!seeded}>Clear Demo Data</button>
      </div>

      <div className="mt-4">
        <h5 className="font-medium">Stored users</h5>
        <pre className="text-xs max-h-40 overflow-auto bg-white p-2 border rounded mt-2">{JSON.stringify(users, null, 2)}</pre>
      </div>
    </div>
  )
}
