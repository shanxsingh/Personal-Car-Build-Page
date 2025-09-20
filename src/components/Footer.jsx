import React from 'react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>© {new Date().getFullYear()} IS300 F Sport • Built with React</div>
        <div className="pill">Press <span className="kbd">G</span> to open Gallery</div>
      </div>
    </footer>
  )
}
