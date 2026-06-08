export default function Header({ onHome }) {
  return (
    <header className="hd" onClick={onHome} title="Accueil">
      <div className="lk">
        <span className="fd">FIDAL</span>
        <span className="sl">/</span>
        <span className="no">NOTAIRES</span>
      </div>
      <div className="htitle">
        <div className="ti2">CONSULT</div>
        <div className="tisub">NOTES DE PREMIER RENDEZ-VOUS</div>
      </div>
      <div className="hicon">
        <svg width="46" height="48" viewBox="0 0 46 46" fill="none" stroke="#6DD5DC"
             strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 8h12l7 7v17a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z" />
          <path d="M23 8v7h7" />
          <line x1="16" y1="20" x2="25" y2="20" />
          <line x1="16" y1="25" x2="27" y2="25" />
          <path d="M38 11c-4 2-9 8-13 17" />
          <path d="M25 28l-1.6 5 5-1.6" />
        </svg>
      </div>
    </header>
  )
}
