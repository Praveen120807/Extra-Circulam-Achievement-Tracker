import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { clearSession } from '../utils/localStorageUtils'

export default function AdminTopBar({ admin }) {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()

  function logout(){
    clearSession()
    nav('/')
  }

  const barStyle = {
    position: 'fixed',
    top: 0,
    left: 220,
    right: 0,
    height: 84,
    background: 'linear-gradient(180deg,var(--card-bg),var(--bg-2))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 28px',
    borderBottom: '1px solid rgba(11,17,36,0.06)',
    zIndex: 90
  }

  const brandStyle = {
    fontSize: 22,
    fontWeight: 800,
    background: 'linear-gradient(90deg,var(--accent-1),var(--accent-2))',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  }

  const avatarStyle = {
    width: 46,
    height: 46,
    borderRadius: '50%',
    background: 'linear-gradient(135deg,var(--accent-1),var(--accent-2))',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    fontWeight: 700,
    cursor: 'pointer'
  }

  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: 10,
    background: 'var(--card-bg)',
    borderRadius: 'var(--radius)',
    boxShadow: 'var(--shadow-1)',
    minWidth: 200,
    overflow: 'hidden'
  }

  const itemStyle = {
    padding: '12px 16px',
    fontSize: 14,
    cursor: 'pointer',
    borderBottom: '1px solid rgba(11,17,36,0.04)'
  }

  function initials(name){
    if(!name) return 'AD'
    return name.split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2)
  }

  return (
    <div style={barStyle}>
      <div style={{display:'flex',flexDirection:'column'}}>
        <div style={brandStyle}>Admin Console</div>
        <div style={{fontSize:12,color:'#64748b',fontWeight:600}}>Manage achievements & users</div>
      </div>
      <div style={{position:'relative'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}} onClick={()=>setOpen(!open)}>
          <div style={avatarStyle}>{initials(admin?.name)}</div>
          <div style={{display:'flex',flexDirection:'column'}}>
            <span style={{fontSize:14,fontWeight:700,color:'#0f172a'}}>{admin?.name || 'Admin'}</span>
            <span style={{fontSize:11,color:'#64748b'}}>Role: Admin</span>
          </div>
          <span style={{fontSize:12,color:'#94a3b8'}}>{open ? '▲' : '▼'}</span>
        </div>
        {open && (
          <>
            <div style={{position:'fixed',inset:0,zIndex:80}} onClick={()=>setOpen(false)} />
            <div style={dropdownStyle}>
              <div style={itemStyle} onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>Settings</div>
              <div style={itemStyle} onMouseEnter={e=>e.currentTarget.style.background='#f8fafc'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>Profile</div>
              <div style={{...itemStyle,borderBottom:'none',color:'#dc2626'}} onClick={logout} onMouseEnter={e=>e.currentTarget.style.background='#fef2f2'} onMouseLeave={e=>e.currentTarget.style.background='transparent'}>Logout</div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
