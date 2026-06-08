import { MAT } from '../data/referentiel'
import { TypeCard } from '../components/cards'

export default function Chooser({ matiereKey, nav }) {
  const m = MAT[matiereKey]
  return (
    <>
      <div className="ttl"><span className="sl">/</span> Choisissez la catégorie</div>
      <div className="grid two">
        {m.cats.map(cat => (
          <TypeCard
            key={cat.key}
            item={{ name: cat.name, icon: cat.icon, desc: cat.desc }}
            color={m.color}
            onClick={() => nav.openCat(cat.key)}
          />
        ))}
      </div>
    </>
  )
}
