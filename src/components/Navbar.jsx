import React from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { getSession, clearSession } from '../utils/localStorageUtils'
import styled from 'styled-components'

const Wrap = styled.header`
  background: linear-gradient(90deg,#eef2ff 0%, #f8f0ff 100%);
  padding:26px 0; /* increased header height to ~96px */
  box-shadow:0 6px 22px rgba(15,23,42,0.06);
`;
const Row = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;`;
const Left = styled.div`display:flex;align-items:center;gap:12px`;
const BrandLink = styled(Link)`font-weight:800;color:#0f172a;text-decoration:none;font-size:18px;display:flex;flex-direction:column;`;
const Tag = styled.span`font-size:12px;color:var(--muted);font-weight:600;margin-top:2px`;
const Right = styled.div`display:flex;gap:12px;align-items:center;`;
const Small = styled.div`color:var(--muted);font-weight:600;font-size:13px`;
const Btn = styled.button`background:linear-gradient(90deg,var(--accent-1),var(--accent-2));color:white;border:0;padding:8px 12px;border-radius:10px;cursor:pointer;font-weight:700`;
const Ghost = styled(Link)`padding:8px 10px;border-radius:10px;text-decoration:none;color:var(--accent-1);font-weight:600`;

export default function Navbar(){
  const nav = useNavigate()
  const session = getSession()

  function logout(){
    clearSession()
    nav('/')
  }

  return (
    <Wrap>
      <div className="container">
        <Row>
          <Left>
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{borderRadius:8,background:'linear-gradient(90deg,var(--accent-1),var(--accent-2))',padding:6}}>
              <rect width="24" height="24" rx="6" fill="url(#g)" />
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0" stopColor="var(--accent-1)" />
                  <stop offset="1" stopColor="var(--accent-2)" />
                </linearGradient>
              </defs>
              <path d="M6 12c1-2 4-4 6-4s5 2 6 4" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <BrandLink to="/">
              Student Extracurricular
              <Tag>Achievements Tracker</Tag>
            </BrandLink>
          </Left>
          <Right>
            {!session && (
              <>
                <Ghost to="/admin-login">Admin</Ghost>
                <Ghost to="/student-login">Student</Ghost>
                <Btn as={Link} to="/student-signup" className="btn-primary">Get Started</Btn>
              </>
            )}
            {session && (
              <>
                <Small>{session.name || session.username} • {session.role}</Small>
                <Btn onClick={logout}>Logout</Btn>
              </>
            )}
          </Right>
        </Row>
      </div>
    </Wrap>
  )
}
