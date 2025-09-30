export default async function handler(req, res) {
  const { q } = req.query;
  if (!q) return res.status(400).json({ error: 'Missing query' });

  const provider = process.env.NEWS_PROVIDER || 'newsapi';
  try {
    if (provider === 'newsapi') {
      const apiKey = process.env.NEWS_API_KEY;
      if (!apiKey) return res.status(500).json({ error: 'API key not configured' });

      const endpoint = `https://newsapi.org/v2/everything?q=${encodeURIComponent(q)}&language=en&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`;
      const r = await fetch(endpoint);
      if (!r.ok) {
        const text = await r.text();
        return res.status(r.status).send(text);
      }
      const data = await r.json();
      return res.status(200).json({ articles: data.articles });
    } else {
      return res.status(500).json({ error: 'Unsupported provider' });
    }
  } catch (err) {
    console.error('news proxy error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
}
