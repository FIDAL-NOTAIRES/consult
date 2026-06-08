import { MAT } from '../data/referentiel'
import { TypeCard } from '../components/cards'

export default function MatiereTypes({ matiereKey, catKey, nav }) {
  const m = MAT[matiereKey]
  const items = catKey ? m.cats.find(c => c.key === catKey).types : m.types
  return (
    <>
      <div className="ttl"><span className="sl">/</span> Type de consultation</div>
      <div className="grid three">
        {items.map(it => (
          <TypeCard key={it.name} item={it} color={m.color} onClick={() => nav.openType(it)} />
        ))}
      </div>
    </>
  )
}
