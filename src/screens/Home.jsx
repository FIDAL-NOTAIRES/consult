import { MAT } from '../data/referentiel'
import { HomeCard } from '../components/cards'

export default function Home({ nav }) {
  return (
    <>
      <div className="ttl"><span className="sl">/</span> Choisissez la matière</div>
      <div className="grid two">
        {Object.values(MAT).map(m => (
          <HomeCard key={m.key} m={m} onClick={() => nav.openMatiere(m.key)} />
        ))}
      </div>
    </>
  )
}
