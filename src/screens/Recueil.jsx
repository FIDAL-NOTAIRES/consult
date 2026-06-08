export default function Recueil({ typeName, nav }) {
  return (
    <>
      <div className="ttl"><span className="sl">/</span> Recueil — premier rendez-vous</div>
      <div className="leaf">
        <div className="lic"><i className="ti ti-clipboard-list" /></div>
        <h3>{typeName}</h3>
        <p>
          Questionnaire de recueil à construire.<br />
          Ici viendront les champs à cocher pendant le rendez-vous : options préremplies,
          branches conditionnelles, points de vigilance.
        </p>
      </div>
      <div className="genbar">
        <span className="genlbl">Générer la note :</span>
        <button className="btn btn-navy" onClick={() => nav.openNote('interne')}>
          <i className="ti ti-file-text" /> Note interne
        </button>
        <button className="btn btn-canard" onClick={() => nav.openNote('client')}>
          <i className="ti ti-user-heart" /> Note client
        </button>
      </div>
    </>
  )
}
