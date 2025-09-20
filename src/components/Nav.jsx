import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav() {
  const links = [
    { to: '/', label: 'Home' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/performance', label: 'Performance' },
    { to: '/build-list', label: 'Build List' },
    { to: '/videos', label: 'Videos' },
    { to: '/contact', label: 'Contact' },
  ]
  return (
    <div className="nav-wrap">
      <nav className="nav">
        <div className="logo">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21c4.97 0 9-4.03 9-9s-4.03-9-9-9S3 7.03 3 12s4.03 9 9 9Z" stroke="url(#g)" strokeWidth="1.6"/>
            <path d="M6.5 12h11" stroke="url(#g)" strokeWidth="1.6" strokeLinecap="round"/>
            <defs>
              <linearGradient id="g" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                <stop stopColor="#e11d48"/>
                <stop offset="1" stopColor="#000000ff"/>
              </linearGradient>
            </defs>
          </svg>
          <div>
            <div>IS300 F Sport</div>
            <div className="badge">2025 Build</div>
          </div>
        </div>
        <div className="links">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={({ isActive }) => `link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
