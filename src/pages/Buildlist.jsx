import React from 'react'
import Page from '../components/Page.jsx'

const parts = [
  { category: 'Aero',   brand: 'OEM+',      item: 'Gloss Black Lip Spoiler',         cost: 220,  date: '2025-03-28' },
  { category: 'Tint',   brand: 'Ceramic',   item: '5% Sides(Back + Rearview) - 15% Sides(Front) - 50% Windshield',      cost: 380,  date: '2025-03-02' },
  { category: 'Wheels', brand: 'FlowForm',  item: '19" Wheels + Performance Tires',  cost: 2200, date: '2025-04-10' },
  { category: 'Exhaust',brand: 'Axle-back', item: 'Sport System',                    cost: 950,  date: '2025-05-06' },
]

export default function BuildList() {
  return (
    <Page title="Build List" subtitle="All parts installed with brand, cost, and dates.">
      <div className="card card-pad">
        <table className="table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Brand</th>
              <th>Part</th>
              <th>Cost ($)</th>
              <th>Installed</th>
            </tr>
          </thead>
          <tbody>
            {parts.map((p, i) => (
              <tr key={i}>
                <td>{p.category}</td>
                <td>{p.brand}</td>
                <td>{p.item}</td>
                <td>{p.cost.toLocaleString()}</td>
                <td>{new Date(p.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Page>
  )
}
