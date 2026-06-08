// Référentiel CONSULT — source unique de la taxonomie.
// Les contenus (questions de recueil, gabarits de note) viendront s'accrocher ici,
// type par type, sans toucher aux composants.

export const MAT = {
  famille: {
    key: 'famille', name: 'Famille', color: '#82AA98', icon: 'users', view: 'types',
    types: [
      { name: 'Régime matrimonial', icon: 'diamond', desc: 'Contrat · changement' },
      { name: 'Pacs', icon: 'heart-handshake', desc: 'Conclusion · dissolution' },
      { name: 'Divorce', icon: 'heart-broken', desc: 'Liquidation · partage' },
      { name: 'Transmission', icon: 'gift', desc: 'Donation · donation-partage · démembrement' },
      { name: 'Anticipation successorale', icon: 'shield', desc: 'Testament · protection du conjoint' },
      { name: 'Succession', icon: 'file-description', desc: 'Règlement · déclaration · partage', special: 'succession' }
    ]
  },
  immobilier: {
    key: 'immobilier', name: 'Immobilier', color: '#33838B', icon: 'building', view: 'chooser',
    cats: [
      {
        key: 'courant', name: 'Immobilier courant', icon: 'home',
        desc: 'Négociation · acquisition · vente · financement · plus-value',
        types: [
          { name: 'Négociation immobilière', icon: 'home-search', desc: 'Mandat · estimation · offre' },
          { name: 'Acquisition', icon: 'key', desc: 'Achat · financement · conditions' },
          { name: 'Vente', icon: 'tag', desc: 'Diagnostics · prix · délais' },
          { name: 'Financement', icon: 'building-bank', desc: 'Prêt · hypothèque · sûretés' },
          { name: 'Plus-value', icon: 'trending-up', desc: 'Calcul · abattements · exonérations' },
          { name: 'Servitudes / voisinage', icon: 'ruler-2', desc: 'Bornage · mitoyenneté' },
          { name: 'Vie de la copropriété', icon: 'building-community', desc: 'Syndic · charges · assemblées' }
        ]
      },
      {
        key: 'technique', name: 'Immobilier technique', icon: 'tool',
        desc: 'VEFA · baux à construction · emphytéotique',
        types: [
          { name: 'VEFA', icon: 'building-skyscraper', desc: 'Sur plan · achèvement · garanties' },
          { name: 'Bail à construction', icon: 'crane', desc: 'Construction · durée · sortie' },
          { name: 'Bail emphytéotique', icon: 'file-certificate', desc: 'Longue durée · redevance' }
        ]
      }
    ]
  },
  entreprises: {
    key: 'entreprises', name: 'Droit notarial des entreprises', color: '#FF982D', icon: 'briefcase', view: 'types',
    types: [
      { name: 'Opération sur capital social', icon: 'coins', desc: 'Dépôt · augmentation · compensation' },
      { name: 'Fusion', icon: 'arrows-join-2', desc: 'Absorption · scission · TUP' },
      { name: 'Statuts', icon: 'license', desc: 'Constitution · modification' }
    ]
  },
  international: {
    key: 'international', name: 'International / autres', color: '#657D96', icon: 'world', view: 'types',
    types: [
      { name: 'Apostille / légalisation', icon: 'certificate', desc: 'Certification · authentification' },
      { name: 'Succession internationale', icon: 'world', desc: 'Règlement UE · biens à l\'étranger' },
      { name: 'Régime matrimonial international', icon: 'diamond', desc: 'Loi applicable · convention' },
      { name: 'Acquisition par un non-résident', icon: 'id', desc: 'Immobilier · fiscalité' },
      { name: 'Procuration authentique internationale', icon: 'signature', desc: 'Mandat · usage à l\'étranger' },
      { name: 'Autres / divers', icon: 'category', desc: 'Cas particuliers' }
    ]
  }
}

// Options de l'écran d'entrée Succession.
export const SUCCESSION_ENTRY = [
  { branch: 'Appel préparatoire', name: 'Appel en vue d\'un premier rendez-vous', icon: 'phone',
    desc: 'Échange préparatoire — qualifier, identifier les parties, fixer le RDV, lister les pièces.' },
  { branch: 'Premier rendez-vous', name: 'Premier rendez-vous', icon: 'calendar-event',
    desc: 'Consultation complète — recueil détaillé pour la note interne ou client.' }
]

// Aperçu textuel d'une matière (sous-titre des cartes d'accueil).
export function matiereDesc(m) {
  if (m.view === 'chooser') return m.cats.map(c => c.name.replace('Immobilier ', '')).join(' · ')
  const names = m.types.map(t => t.name)
  return names.slice(0, 4).join(' · ') + (names.length > 4 ? '…' : '')
}
