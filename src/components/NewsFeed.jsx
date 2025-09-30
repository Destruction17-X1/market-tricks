import { useEffect, useState } from 'react';

export default function NewsFeed({ query }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!query) {
      setArticles([]);
      setError(null);
      return;
    }

    let ignore = false;
    setLoading(true);
    setError(null);

    fetch(`/api/news?q=${encodeURIComponent(query)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Server ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!ignore) {
          setArticles(data.articles || []);
        }
      })
      .catch((e) => {
        if (!ignore) setError(e.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => (ignore = true);
  }, [query]);

  return (
    <div className="space-y-4">
      {loading && <div className="text-gray-300">Loading...</div>}
      {error && <div className="text-red-400">Error: {error}</div>}
      {!loading && !error && articles.length === 0 && (
        <div className="text-gray-400">No articles. Try searching for a ticker or topic.</div>
      )}

      {articles.map((a, i) => (
        <article key={i} className="bg-mid-900 p-4 rounded-2xl border border-gray-700 hover:border-blue-600 transition">
          <a href={a.url} target="_blank" rel="noreferrer" className="text-lg font-semibold">
            {a.title}
          </a>
          <div className="text-gray-400 text-sm mt-1">{a.source?.name || a.source} • {new Date(a.publishedAt || a.published_at || a.date).toLocaleString()}</div>
          {a.description && <p className="text-gray-300 text-sm mt-2">{a.description}</p>}
        </article>
      ))}
    </div>
  );
}
