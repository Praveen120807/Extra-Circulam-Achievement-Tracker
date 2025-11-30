import React from 'react'

const MENU_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'events', label: 'Events' },
  { id: 'participation', label: 'Participation' }
]

export default function AdminSidebar({ activeTab, onTabChange, counts = {} }) {
  const wrapStyle = {
    height: '100vh',
    width: 220,
    background: 'linear-gradient(180deg, var(--accent-1), rgba(15,23,42,0.96))',
    position: 'fixed',
    top: 0,
    left: 0,
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '4px 0 30px rgba(11,17,36,0.08)'
  }

  const logoStyle = {
    padding: '20px 18px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    display: 'flex',
    alignItems: 'center',
    gap: 12
  }

  const logoIconStyle = {
    width: 40,
    height: 40,
    background: 'rgba(255,255,255,0.12)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 16,
    fontWeight: 700,
    color: 'white'
  }

  const navStyle = { 
    padding: '18px 12px', 
    flex: 1,
    overflowY: 'auto'
  }

  const itemStyle = (active) => ({
    width: '100%',
    textAlign: 'left',
    padding: '12px 16px',
    borderRadius: 8,
    marginBottom: 8,
    background: active ? 'rgba(255,255,255,0.06)' : 'transparent',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: 14,
    fontWeight: active ? 600 : 500,
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    transition: 'background .14s ease, transform .12s ease',
    transform: active ? 'translateX(2px)' : 'none'
  })
  const countBadgeStyle = {
    marginLeft: 'auto',
    fontSize: 12,
    fontWeight: 700,
    background: 'rgba(255,255,255,0.08)',
    color: 'white',
    padding: '4px 8px',
    borderRadius: 999
  }

  const footerStyle = { 
    padding: 16, 
    borderTop: '1px solid rgba(255,255,255,0.04)',
    color: 'rgba(255,255,255,0.72)',
    fontSize: 12,
    textAlign: 'center'
  }

  return (
    <div style={wrapStyle}>
      <div style={logoStyle}>
        <div style={logoIconStyle}>AD</div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>
            Admin Panel
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>
            Management
          </div>
        </div>
      </div>

      <nav style={navStyle}>
        {MENU_ITEMS.map(item => (
          <button 
            key={item.id} 
            onClick={() => onTabChange(item.id)} 
            style={itemStyle(activeTab === item.id)}
            onMouseOver={(e) => {
              if (activeTab !== item.id) {
                e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              }
            }}
            onMouseOut={(e) => {
              if (activeTab !== item.id) {
                e.currentTarget.style.background = 'transparent'
              }
            }}
          >
            <span>{item.label}</span>
            {item.id === 'achievements' && typeof counts.achievements === 'number' && (
              <span style={countBadgeStyle}>{counts.achievements}</span>
            )}
            {item.id === 'events' && typeof counts.events === 'number' && (
              <span style={countBadgeStyle}>{counts.events}</span>
            )}
          </button>
        ))}
      </nav>

      <div style={footerStyle}>
        <div>© 2025 AchieveTrack</div>
        <div style={{ marginTop: 4 }}>Admin v1</div>
      </div>
    </div>
  )
}
