import React from 'react'
import styled, { keyframes } from 'styled-components'

const fade = keyframes`
  from { opacity: 0; transform: translateY(8px) scale(0.98) }
  to { opacity: 1; transform: translateY(0) scale(1) }
`;

const Backdrop = styled.div`
  position:fixed;inset:0;background:rgba(11,17,36,0.5);display:flex;align-items:center;justify-content:center;z-index:60;padding:20px;
`;
const Dialog = styled.div`
  width:100%;max-width:680px;background:var(--card-bg);border-radius:var(--radius);padding:18px;animation:${fade} 180ms ease;box-shadow:var(--shadow-1);
`;
const Close = styled.button`position:absolute;right:18px;top:14px;background:transparent;border:0;font-weight:700;color:var(--muted);cursor:pointer`;

export default function Modal({ children, onClose, title }){
  return (
    <Backdrop onClick={(e)=>{ if(e.target === e.currentTarget) onClose && onClose() }}>
      <Dialog className="card" role="dialog" aria-modal="true">
        <div style={{position:'relative'}}>
          <Close onClick={onClose}>✕</Close>
          {title && <h3 style={{marginBottom:8}}>{title}</h3>}
          <div>{children}</div>
        </div>
      </Dialog>
    </Backdrop>
  )
}
