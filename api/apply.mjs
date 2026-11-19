export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' })
  return res.status(200).json({
    ok: true,
    demo: true,
    message: 'Demo mode: no file was changed. Run Point-and-Fix locally to apply fixes.',
  })
}