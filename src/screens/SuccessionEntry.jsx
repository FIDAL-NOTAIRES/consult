import { MAT, SUCCESSION_ENTRY } from '../data/referentiel'
import { TypeCard } from '../components/cards'

export default function SuccessionEntry({ nav }) {
  const color = MAT.famille.color
  return (
    <>
      <div className="ttl"><span className="sl">/</span> Contexte de la consultation</div>
      <div className="grid two">
        {SUCCESSION_ENTRY.map(o => (
          <TypeCard
            key={o.branch}
            item={{ name: o.name, icon: o.icon, desc: o.desc }}
            color={color}
            onClick={() => nav.openBranch(o.branch)}
          />
        ))}
      </div>
    </>
  )
}
