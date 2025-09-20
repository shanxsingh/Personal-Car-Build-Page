import React from 'react'
import Page from '../components/Page.jsx'

export default function Videos() {
  return (
    <Page title="Videos" subtitle="Embed TikToks, Reels, or YouTube clips of the IS300.">
      <div className="grid cols-2">
        {/* Replace with your own embeds/iframes */}
        {/* Cinematic Edit (Instagram Reel) */}
            <div className="card card-pad">
            <h3 style={{ marginTop: 0 }}>Cinematic Edit</h3>
            <div style={{ position: 'relative', paddingTop: '177.78%' /* 9:16 aspect */ }}>
                <iframe
                src="https://www.instagram.com/reel/DMqY0FQyFEZ/embed"
                title="Cinematic Edit — Instagram Reel"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                    borderRadius: 12,
                }}
                />
            </div>
            </div>



        <div className="card card-pad">
            <h3 style={{ marginTop: 0 }}>Close Ups Edit</h3>
            <div style={{ position: 'relative', paddingTop: '120%' }}>
             <iframe
                src="https://www.instagram.com/reel/DNSUXWruCPh/embed"
                title="Instagram Reel"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    border: 0,
                    borderRadius: 12,
                }}
            ></iframe>
        </div>
        </div>
      </div>
    </Page>
  )
}
