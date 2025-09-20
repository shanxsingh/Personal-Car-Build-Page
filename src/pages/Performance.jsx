import React from 'react'
import Page from '../components/Page.jsx'

export default function Performance() {
  return (
    <Page title="Performance" subtitle="Key specs and metrics. Add before/after if tuned.">
      <div className="grid cols-3">
        <div className="stat card">
          <div className="value">6.9s</div>
          <div className="label">0–60 mph (stock est.)</div>
        </div>
        <div className="stat card">
          <div className="value">241 hp</div>
          <div className="label">Horsepower</div>
        </div>
        <div className="stat card">
          <div className="value">258 lb-ft</div>
          <div className="label">Torque</div>
        </div>
      </div>

      <div className="section card card-pad">
        <h3 style={{ marginTop: 0 }}>Dyno / Track Notes</h3>
        <p className="lead">Add charts, timeslips, or telemetry here. You can embed images of dyno graphs or use tables to compare runs.</p>
        <table className="table">
          <thead>
            <tr>
              <th>Run</th><th>Config</th><th>HP</th><th>TQ</th><th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>01</td><td>Stock</td><td>241</td><td>258</td><td>Baseline</td></tr>
            <tr><td>02</td><td>Axle-back</td><td>244</td><td>260</td><td>Sound check</td></tr>
          </tbody>
        </table>
      </div>
    </Page>
  )
}
