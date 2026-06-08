import { matiereDesc } from '../data/referentiel'

export function HomeCard({ m, onClick }) {
  return (
    <div className="hcard" onClick={onClick}>
      <div className="band" style={{ background: m.color }}>
        <div className="past"><i className={`ti ti-${m.icon}`} style={{ color: m.color }} /></div>
        <i className="ti ti-chevron-right bchev" />
      </div>
      <div className="body">
        <p className="t">{m.name}</p>
        <p className="d">{matiereDesc(m)}</p>
      </div>
    </div>
  )
}

export function TypeCard({ item, color, onClick }) {
  return (
    <div className="tc" style={{ '--mc': color }} onClick={onClick}>
      <div className="tic" style={{ background: color }}><i className={`ti ti-${item.icon}`} /></div>
      <div>
        <p className="t">{item.name}</p>
        <p className="d">{item.desc}</p>
      </div>
      <i className="ti ti-chevron-right chev" />
    </div>
  )
}
