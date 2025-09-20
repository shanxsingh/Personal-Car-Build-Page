import React, { useState } from 'react'
import Page from '../components/Page.jsx'

export default function Contact() {
  const [status, setStatus] = useState('')
  function handleSubmit(e) {
    e.preventDefault()
    setStatus("Thanks! I'll get back to you soon.")
    e.currentTarget.reset()
  }
  return (
    <Page title="Contact & Social" subtitle="Collabs, shoots, and meetups. Let’s connect.">
      <div className="grid cols-2">
        {/* Social Links */}
        <div className="card card-pad">
          <h3 style={{ marginTop: 0 }}>DM / Socials</h3>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 20 }}>
            <li>
              <a className="link active" href="https://instagram.com/murd3red.isf" target="_blank" rel="noreferrer">
                Instagram — @murd3red.isf
              </a>
            </li>
            <li>
              <a className="link active" href="https://tiktok.com/@murd3red.isf" target="_blank" rel="noreferrer">
                TikTok — @murd3red.isf
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Form */}
        <div className="card card-pad">
          <h3 style={{ marginTop: 0 }}>Send a Message</h3>
          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
            <input required placeholder="Your name" style={field} />
            <input required type="email" placeholder="Email" style={field} />
            <textarea required placeholder="Message" rows={6} style={field} />
            <button className="cta" type="submit">Send →</button>
            {status && <div className="pill">{status}</div>}
          </form>
        </div>
      </div>
    </Page>
  )
}

const field = {
  background: 'rgba(255,255,255,.04)',
  border: '1px solid rgba(255,255,255,.12)',
  borderRadius: 12,
  padding: '12px 14px',
  color: 'var(--text)'
}
