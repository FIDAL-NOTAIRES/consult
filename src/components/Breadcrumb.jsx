import React from 'react'

export default function Breadcrumb({ stack, popTo }) {
  return (
    <div className="bc">
      {stack.map((f, i) => {
        const last = i === stack.length - 1
        const dot = f.dot ? <span className="dot" style={{ background: f.dot }} /> : null
        return (
          <React.Fragment key={i}>
            {i > 0 && <span className="sep">›</span>}
            {last ? (
              <span className="cur">{dot}<b>{f.label}</b></span>
            ) : (
              <span className="lnk" onClick={() => popTo(i)}>
                {f.label === 'Accueil' && <i className="ti ti-arrow-left" />}
                {dot}{f.label}
              </span>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
