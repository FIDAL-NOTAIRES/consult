export default function Note({ typeName, kind }) {
  const label = kind === 'interne' ? 'Note interne' : 'Note client'
  const icon = kind === 'interne' ? 'file-text' : 'user-heart'
  const desc = kind === 'interne'
    ? 'Format interne : factuel, analyse juridique, points de vigilance, diligences à accomplir.'
    : 'Format client : pédagogique, vouvoiement, ton formel.'
  return (
    <>
      <div className="ttl"><span className="sl">/</span> {label}</div>
      <div className="leaf">
        <div className="lic"><i className={`ti ti-${icon}`} /></div>
        <h3>{label} — {typeName}</h3>
        <p>
          {desc}<br />
          La note générée à partir du recueil s'affichera ici. — à construire
        </p>
      </div>
    </>
  )
}
