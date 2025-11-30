import React, { useEffect, useState } from 'react'
import { getUsers, getSession } from '../utils/localStorageUtils'

export default function DebugPanel() {
  const [users, setUsers] = useState([])
  const [session, setSession] = useState(null)

  useEffect(() => {
    const loadData = () => {
      setUsers(getUsers())
      setSession(getSession())
    }
    loadData()
    // Refresh every 2 seconds
    const interval = setInterval(loadData, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      right: 0,
      width: '400px',
      maxHeight: '50vh',
      overflow: 'auto',
      background: '#1a1a1a',
      color: '#00ff00',
      padding: '10px',
      fontSize: '12px',
      fontFamily: 'monospace',
      borderTop: '2px solid #00ff00',
      zIndex: 9999
    }}>
      <div style={{marginBottom: '10px', fontWeight: 'bold'}}>🐛 DEBUG PANEL</div>
      
      <div style={{marginBottom: '10px'}}>
        <div style={{color: '#ffff00'}}>Current Session:</div>
        <pre style={{margin: 0, fontSize: '11px', color: '#fff'}}>
          {session ? JSON.stringify(session, null, 2) : 'No session'}
        </pre>
      </div>

      <div>
        <div style={{color: '#ffff00'}}>Stored Users ({users.length}):</div>
        {users.map((u, i) => (
          <div key={i} style={{
            background: '#2a2a2a',
            padding: '5px',
            margin: '5px 0',
            borderLeft: '3px solid ' + (u.role === 'admin' ? '#ff6b6b' : '#4ecdc4')
          }}>
            <div>📧 {u.email}</div>
            <div>🔑 {u.password}</div>
            <div>👤 {u.role}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
