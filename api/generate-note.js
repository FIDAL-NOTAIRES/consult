// Fonction serverless Vercel — génération de note.
// STUB pour l'instant : la clé API n'est jamais exposée au navigateur ;
// elle est lue depuis la variable d'environnement ANTHROPIC_API_KEY (réglée sur Vercel).
//
// À construire ensuite :
//  - bâtir le prompt à partir du référentiel + des réponses de recueil + de la transcription Plaud
//  - deux gabarits : note interne (factuel/analyse/vigilance/diligences) et note client (pédagogique, vouvoiement)

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { type = '', kind = 'interne', recueil = {}, transcript = '' } = req.body || {}
  const apiKey = process.env.ANTHROPIC_API_KEY

  // Sans clé configurée, on renvoie une note factice pour que le squelette tourne.
  if (!apiKey) {
    return res.status(200).json({
      stub: true,
      note: `[Stub] ${kind === 'interne' ? 'Note interne' : 'Note client'} — ${type}\n\n` +
            `La génération réelle sera branchée ici.\n` +
            `(Définir ANTHROPIC_API_KEY dans les variables d'environnement Vercel.)`
    })
  }

  try {
    const r = await fetchIA('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', // 21/12/2026 — claude-sonnet-4-6 retiré au plus tôt le 17/02/2027 ; modèle de la suite (MONETA, TRENTE, MARTEAU)
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content:
              `TODO — prompt de note ${kind} pour une consultation « ${type} ».\n\n` +
              `Recueil : ${JSON.stringify(recueil)}\n\n` +
              `Transcription Plaud :\n${transcript}`
          }
        ]
      })
    })
    const data = await r.json()
    const note = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('\n')
    return res.status(200).json({ note, raw: data })
  } catch (e) {
    return res.status(500).json({ error: String(e) })
  }
}


/* PLAFOND MENSUEL DES APPELS PAYANTS (18/12/2026, JFD) — tenu par MORNING (/api/plafond) : 10 $ puis paliers de 5 $.
   Palier atteint et non validé par Jean-François Dumetz : l'appel à l'IA n'est pas fait, une réponse « refusée » (429)
   portant le motif est rendue à la place, et l'outil l'affiche comme toute erreur du service. Lecture gardée 60 s ;
   si MORNING ne répond pas, l'appel se fait normalement (une panne du relevé ne bloque pas l'étude). */
let _plafondLu = null;
async function fetchIA(url, options) {
  if (!_plafondLu || Date.now() - _plafondLu.le > 60000) {
    let bloque = false;
    try { const r = await fetch("https://connexion-omega.vercel.app/api/plafond", { signal: AbortSignal.timeout(5000) }); if (r.ok) bloque = !!(await r.json()).en_attente; } catch (e) { /* MORNING muet : on continue */ }
    _plafondLu = { le: Date.now(), bloque };
  }
  if (_plafondLu.bloque) {
    const message = "Plafond mensuel des appels payants atteint : en attente de validation par Jean-François Dumetz dans MORNING.";
    return new Response(JSON.stringify({ type: "error", error: { type: "plafond", message } }), { status: 429, headers: { "Content-Type": "application/json" } });
  }
  return fetch(url, options);
}
