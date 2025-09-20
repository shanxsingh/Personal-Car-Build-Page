import React from 'react'
import cover from '../assets/lexicover.jpeg'

export default function Home() {
  return (
    <div className="container">
      <div className="section hero card">
        <div className="card-pad">
          <h1>2025 Lexus IS300 F Sport</h1>
            <p style={{ fontSize: '16px', color: 'var(--muted)', marginTop: '6px' }}>
            Owner: Gurshan Singh
            </p>
            <p>
            Clean. Aggressive. Daily-drivable. This site documents the mods, photoshoots, and performance
            evolution of my IS300 F Sport.
            </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 14 }}>
  <a
    className="cta"
    href="https://instagram.com/murd3red.isf"
    target="_blank"
    rel="noreferrer"
    style={{ background: '#b01515ff' }}  // Instagram pink
  >
    Instagram
  </a>
  <a
    className="cta"
    href="https://tiktok.com/@murd3red.isf"
    target="_blank"
    rel="noreferrer"
    style={{ background: '#010101' }}  // TikTok black
  >
    TikTok
  </a>
</div>

        </div>
        <div className="lightbox">
            <img
                src={cover}
                alt="My Lexus IS300 F Sport — cover"
                style={{ width: '80%', height: 320, objectFit: 'cover', objectPosition: 'center'}}
            />
        </div>
        </div>

      <div className="grid cols-3 section">
        {[
          { value: '2025', label: 'Model Year' },
          { value: 'RWD', label: 'Drivetrain' },
          { value: 'F Sport', label: 'Trim' },
        ].map((s) => (
          <div className="stat card" key={s.label}>
            <div className="value">{s.value}</div>
            <div className="label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
