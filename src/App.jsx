import { useState } from 'react'
import { MAT } from './data/referentiel'
import Header from './components/Header'
import Breadcrumb from './components/Breadcrumb'
import Home from './screens/Home'
import MatiereTypes from './screens/MatiereTypes'
import Chooser from './screens/Chooser'
import SuccessionEntry from './screens/SuccessionEntry'
import Recueil from './screens/Recueil'
import Note from './screens/Note'

const HOME = { view: 'home', label: 'Accueil' }

export default function App() {
  const [stack, setStack] = useState([HOME])
  const current = stack[stack.length - 1]

  const push = f => setStack(s => [...s, f])
  const popTo = i => setStack(s => s.slice(0, i + 1))
  const goHome = () => setStack([HOME])

  const nav = {
    goHome,
    openMatiere: key => {
      const m = MAT[key]
      push({ view: m.view === 'chooser' ? 'chooser' : 'types', matiereKey: key, color: m.color, label: m.name, dot: m.color })
    },
    openCat: catKey => {
      const m = MAT[current.matiereKey]
      const cat = m.cats.find(c => c.key === catKey)
      push({ view: 'catTypes', matiereKey: current.matiereKey, catKey, color: m.color, label: cat.name })
    },
    openType: t => {
      if (t.special === 'succession') {
        push({ view: 'succession', matiereKey: current.matiereKey, color: current.color, label: 'Succession' })
      } else {
        push({ view: 'recueil', color: current.color, typeName: t.name, label: t.name })
      }
    },
    openBranch: branch => push({ view: 'recueil', color: current.color, typeName: branch, label: branch }),
    openNote: kind => push({
      view: 'note', color: current.color, typeName: current.typeName, kind,
      label: kind === 'interne' ? 'Note interne' : 'Note client'
    })
  }

  return (
    <div className="wrap">
      <Header onHome={goHome} />
      <Breadcrumb stack={stack} popTo={popTo} />
      {renderScreen(current, nav)}
      <div className="foot">CONSULT · squelette · FIDAL Notaires — charte v2.2</div>
    </div>
  )
}

function renderScreen(c, nav) {
  switch (c.view) {
    case 'home': return <Home nav={nav} />
    case 'types': return <MatiereTypes matiereKey={c.matiereKey} nav={nav} />
    case 'chooser': return <Chooser matiereKey={c.matiereKey} nav={nav} />
    case 'catTypes': return <MatiereTypes matiereKey={c.matiereKey} catKey={c.catKey} nav={nav} />
    case 'succession': return <SuccessionEntry nav={nav} />
    case 'recueil': return <Recueil typeName={c.typeName} color={c.color} nav={nav} />
    case 'note': return <Note typeName={c.typeName} color={c.color} kind={c.kind} nav={nav} />
    default: return null
  }
}
