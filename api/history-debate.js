// Vercel Serverless Function — Live AI History Debate Arena powered by Gemini API
// Expects GEMINI_API_KEY in Vercel Environment Variables.
// Zero external dependencies (uses native Node 18+ fetch).

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.GEMINI_API_KEY;
  const prompt = String(req.body?.prompt || '').trim().slice(0, 280);
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

  if (!apiKey) {
    return res.status(200).json({ live: false, replies: buildFallbackDebate(prompt) });
  }

  const systemInstruction = `You are moderating a witty, insightful, Kurzgesagt-style group chat debate between 4 historical legends:
1. Albert Einstein (1915 CE, color #4DC7EB, avatar "⚛️")
2. Cleopatra VII (48 BCE, color #FFB800, avatar "👑")
3. Leonardo da Vinci (1503 CE, color #00F5D4, avatar "🎨")
4. Ada Lovelace (1843 CE, color #F472B6, avatar "💻")

Respond to the user's question with a lively 4-message debate where they reference each other playfully while staying historically grounded.
Return ONLY valid JSON: {"replies":[{"who":"...","era":"...","color":"...","avatar":"...","text":"..."}]} with each message 1-2 crisp sentences (max 190 chars).`;

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: `${systemInstruction}\n\nUser asks: "${prompt}"` }] }],
          generationConfig: { responseMimeType: 'application/json', temperature: 0.85 }
        })
      }
    );

    if (!resp.ok) {
      return res.status(200).json({ live: false, replies: buildFallbackDebate(prompt) });
    }

    const data = await resp.json();
    const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.replies) && parsed.replies.length) {
      return res.status(200).json({ live: true, replies: parsed.replies.slice(0, 4) });
    }
  } catch {
    // Fall through cleanly to local fallback
  }

  return res.status(200).json({ live: false, replies: buildFallbackDebate(prompt) });
}

function buildFallbackDebate(topic) {
  return [
    { who: 'Albert Einstein', era: '1915 CE', color: '#4DC7EB', avatar: '⚛️', text: `Thinking about "${topic}"—imagination always outruns equations, yet spacetime keeps the receipts.` },
    { who: 'Cleopatra VII', era: '48 BCE', color: '#FFB800', avatar: '👑', text: `Charming theory, Albert, but every breakthrough in "${topic}" ultimately comes down to diplomacy, strategy, and who controls the library.` },
    { who: 'Leonardo da Vinci', era: '1503 CE', color: '#00F5D4', avatar: '🎨', text: `I literally sketched a prototype for "${topic}" in mirror-writing in 1492—give me ten minutes and some charcoal.` },
    { who: 'Ada Lovelace', era: '1843 CE', color: '#F472B6', avatar: '💻', text: `While Leonardo sketches, I've already written the algorithm to simulate "${topic}" across a thousand centuries.` }
  ];
}
