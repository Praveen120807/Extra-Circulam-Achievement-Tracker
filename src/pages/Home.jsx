import React from 'react'
import { Link } from 'react-router-dom'
import styled from 'styled-components'

const Hero = styled.section`
  min-height:auto;
  width:100%;
  padding:32px 0;
  margin:0;
  display:flex;
  align-items:center;
  justify-content:center;
  background:linear-gradient(180deg,#f8fbff 0%, #ffffff 50%);
  box-sizing:border-box;
`;

const Inner = styled.div`
  max-width:980px;
  width:100%;
  display:flex;
  flex-direction:column;
  align-items:center;
  gap:24px;
  padding:16px 24px;
  margin:auto;
  box-sizing:border-box;
  @media (max-width: 768px) {
    padding:12px 16px;
    gap:20px;
  }
`;
const RolesRow = styled.div`
  display:flex;
  gap:20px;
  flex-wrap:wrap;
  justify-content:center;
  width:100%;
`;
const RoleCard = styled.div`
  width:380px;
  display:flex;
  flex-direction:column;
  align-items:center;
  padding:20px;
  gap:12px;
  border-radius:12px;
  background:linear-gradient(180deg,#ffffff,#fbfbff);
  box-shadow:0 12px 30px rgba(2,6,23,0.06);
  transition:transform .22s cubic-bezier(.2,.9,.3,1),box-shadow .22s ease;
  &:hover{transform:translateY(-8px);box-shadow:0 20px 40px rgba(2,6,23,0.09)}
  @media (max-width: 768px) {
    width:100%;
    max-width:380px;
    padding:16px;
    gap:10px;
  }
`;
const RoleTitle = styled.h2`margin:0 0 4px 0;text-align:center;font-size:1.25rem;color:var(--text-900);`;
const RoleSub = styled.div`font-size:0.85rem;color:var(--muted);margin-bottom:6px;text-align:center;`;
const RoleDesc = styled.p`margin:0;color:var(--muted);text-align:center;line-height:1.45;`;
const ImgWrap = styled.div`
  width:64px;
  height:64px;
  display:flex;
  align-items:center;
  justify-content:center;
  border-radius:50%;
  overflow:hidden;
  box-shadow:var(--shadow-2);
  border:3px solid rgba(255,255,255,0.85);
  background: #fff;
`;
const RoleImg = styled.img`
  width:100%;
  height:100%;
  object-fit:cover;
  display:block;
  transform-origin:center center;
  transform: ${p => (p.$scale ? `scale(${p.$scale})` : 'scale(1)')};
`;
const CTA = styled(Link)`display:inline-block;padding:10px 14px;border-radius:10px;color:white;text-decoration:none;font-weight:700;background:linear-gradient(90deg,var(--accent-1),var(--accent-2));transition:transform .18s ease,box-shadow .18s ease;box-shadow:0 6px 18px rgba(3,10,45,0.12);&:hover{transform:translateY(-3px);box-shadow:0 12px 30px rgba(3,10,45,0.12)}`;
const HeroTitle = styled.h1`
  margin:0;
  padding:0;
  font-size:1.75rem;
  color:var(--text-900);
  text-align:center;
  line-height:1.2;
  @media (max-width: 768px) {
    font-size:1.5rem;
  }
`;
const HeroSubtitle = styled.p`
  margin:0 auto;
  padding:0;
  color:var(--muted);
  text-align:center;
  max-width:600px;
  font-size:1rem;
  line-height:1.4;
  @media (max-width: 768px) {
    font-size:0.95rem;
    max-width:100%;
  }
`;

export default function Home(){
  return (
    <Hero>
      <Inner>
        <HeroTitle>Student Extracurricular Achievements</HeroTitle>
        <HeroSubtitle>Track, verify and showcase student activities and awards — private to your browser, simple to use.</HeroSubtitle>
        <RolesRow>
          <RoleCard>
            <div>
              <RoleTitle>Admin</RoleTitle>
              <RoleSub>Manage records & exports</RoleSub>
            </div>
            <ImgWrap>
              <RoleImg src="admin-support-black-glyph-icon-600nw-1688752765.webp" alt="admin avatar" $scale={0.95} />
            </ImgWrap>
            <RoleDesc>Create, verify and curate student achievement entries. Export reports and keep an organized record — all stored locally in your browser.</RoleDesc>
            <div style={{marginTop:12}}>
              <CTA to="/admin-login">Login</CTA>
            </div>
          </RoleCard>

          <RoleCard>
            <div>
              <RoleTitle>Student</RoleTitle>
              <RoleSub>Log & showcase activities</RoleSub>
            </div>
            <ImgWrap>
              <RoleImg src="/user-icon-member-login-isolated-vector.jpg" alt="student avatar" $scale={1.15} />
            </ImgWrap>
            <RoleDesc>Record your activities, awards and certificates. Build a shareable summary you can export or print to support applications and portfolios.</RoleDesc>
            <div style={{marginTop:12}}>
              <CTA to="/student-login" style={{background:'linear-gradient(90deg,var(--accent-3),var(--accent-1))'}}>Login</CTA>
            </div>
          </RoleCard>
        </RolesRow>

        
      </Inner>
    </Hero>
  )
}
