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
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6', // TODO confirmer le modèle retenu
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
