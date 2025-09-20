import React from 'react'

export default function Page({ title, subtitle, children }) {
  return (
    <div className="container">
      <div className="section card card-pad">
        <h2>{title}</h2>
        {subtitle && <p className="lead">{subtitle}</p>}
        {children}
      </div>
    </div>
  )
}
