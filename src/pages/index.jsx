import { useState } from 'react';
import Header from '../components/Header';
import NewsFeed from '../components/NewsFeed';
import GuidanceCard from '../components/GuidanceCard';
import StarField from '../components/StarField';

export default function Home() {
  const [query, setQuery] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-900 to-black text-white relative overflow-hidden">
      <StarField />
      <div className="relative z-10 max-w-6xl mx-auto p-6">
        <Header />
        <div className="flex justify-center mt-6">
          <form onSubmit={(e) => e.preventDefault()} className="flex w-full max-w-lg">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search ticker or topic (e.g. AAPL, inflation)"
              className="flex-1 p-3 rounded-l-2xl bg-mid-900 placeholder-gray-400 focus:outline-none"
            />
            <button
              onClick={() => {}}
              className="px-4 rounded-r-2xl bg-blue-600 hover:bg-blue-700"
              type="button"
            >
              Search
            </button>
          </form>
        </div>

        <main className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <section className="lg:col-span-2">
            <NewsFeed query={query} />
          </section>

          <aside>
            <div className="space-y-4">
              <GuidanceCard />
              <div className="bg-mid-900 p-4 rounded-2xl border border-gray-700">
                <h3 className="font-semibold text-lg mb-2">Quick Analysis</h3>
                <p className="text-gray-300 text-sm">
                  Enter a ticker above to fetch recent headlines and sentiment. This panel can later show price snapshots and simple indicators (SMA, RSI).
                </p>
              </div>
            </div>
          </aside>
        </main>

        <footer className="text-center text-gray-400 mt-12">
          © {new Date().getFullYear()} Market Insights — For educational purposes only.
        </footer>
      </div>
    </div>
  );
}
