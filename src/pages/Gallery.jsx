import React from 'react'
import Page from '../components/Page.jsx'
import g1 from '../assets/lexi.jpeg'
import g2 from '../assets/lexi2.jpeg'
import g4 from '../assets/lexi4.jpeg'
import g5 from '../assets/lexi5.jpeg'
import g6 from '../assets/lexi6.jpeg'
import g7 from '../assets/lexi7.jpeg'
import g8 from '../assets/lexi8.png'
import g9 from '../assets/lexi9.jpeg'


const samplePhotos = [g1, g2, g4, g5, g6, g7, g8, g9]


export default function Gallery() {
  return (
    <Page title="Photo Gallery" subtitle="Cinematic stills, rolling shots, and detail work. Replace with your own images.">
      <div className="grid cols-4">
        {samplePhotos.map((src, i) => (
            <div key={i} className="card lightbox">
                <img src={src} alt={`Gallery ${i+1}`} className="gallery-img" />
            </div>
        ))}
      </div>
    </Page>
  )
}
