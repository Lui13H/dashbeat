/* api/classify.js — Vercel Serverless Function
   Proxy para o Gemini Flash API. A chave fica em GEMINI_API_KEY
   nas variáveis de ambiente do Vercel, nunca exposta ao browser. */

const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

module.exports = async function handler(req, res) {
  /* CORS: permite chamadas do GitHub Pages e do próprio Vercel */
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { artist, title } = req.body || {};
  if (!artist || !title) return res.status(400).json({ error: 'Missing artist or title' });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(500).json({ error: 'API key not configured on server' });

  const prompt =
    `You are a music genre expert. Classify the song "${title}" by "${artist}". ` +
    `Return 2 to 5 specific music subgenres as a JSON array of objects with "genre" and "pct" ` +
    `(integer percentage, all pct summing to 100), ordered from most to least predominant. ` +
    `Return ONLY the JSON array, no explanations. ` +
    `Example: [{"genre":"Thrash Metal","pct":60},{"genre":"Heavy Metal","pct":25},{"genre":"Speed Metal","pct":15}]`;

  try {
    const upstream = await fetch(`${GEMINI_URL}?key=${key}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.1, maxOutputTokens: 180 }
      })
    });

    const data = await upstream.json();
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(502).json({ error: 'Upstream request failed' });
  }
};
