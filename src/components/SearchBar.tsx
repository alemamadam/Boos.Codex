import { useEffect, useState } from 'react';
import { Search, X, Loader2 } from 'lucide-react';
import { searchBosses } from '@/lib/search';
import type { BossSearchResult } from '@/lib/types';
import { DifficultySkulls } from './DifficultySkulls';

interface SearchBarProps {
  onNavigate: (slug: string) => void;
  gameFilter: string | null;
}

export function SearchBar({ onNavigate, gameFilter }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<BossSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState(false);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const t = setTimeout(() => {
      searchBosses(query, gameFilter)
        .then((r) => {
          setResults(r);
          setLoading(false);
          setShowResults(true);
        })
        .catch(() => setLoading(false));
    }, 220);
    return () => clearTimeout(t);
  }, [query, gameFilter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (results.length > 0) {
      onNavigate(results[0].slug);
      setShowResults(false);
    }
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit}>
        <div
          className={`group relative flex items-center gap-3 rounded-full border bg-ink-850/90 px-5 py-3.5 backdrop-blur-sm transition-all duration-300 ${
            focused
              ? 'border-bronze-500/70 search-rune-glow'
              : 'border-bronze-700/40 hover:border-bronze-600/50'
          }`}
        >
          <Search
            className={`h-5 w-5 shrink-0 transition-colors duration-300 ${
              focused ? 'text-bronze-400' : 'text-bronze-600'
            }`}
            strokeWidth={1.5}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              setFocused(true);
              if (results.length > 0) setShowResults(true);
            }}
            onBlur={() => {
              setFocused(false);
              setTimeout(() => setShowResults(false), 150);
            }}
            placeholder="Speak the name of the fallen…"
            className="w-full bg-transparent font-serif text-lg text-parchment-100 placeholder:text-parchment-400/50 focus:outline-none"
          />
          {loading && (
            <Loader2 className="h-4 w-4 animate-spin text-bronze-500" strokeWidth={1.5} />
          )}
          {!loading && query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setResults([]);
                setShowResults(false);
              }}
              className="text-parchment-400/60 transition-colors hover:text-parchment-200"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </form>

      {showResults && results.length > 0 && (
        <div className="absolute z-30 mt-2 w-full overflow-hidden rounded-lg border border-bronze-700/40 bg-ink-850/95 shadow-2xl backdrop-blur-md animate-fade-in">
          <ul className="scrollbar-thin max-h-80 overflow-y-auto">
            {results.map((r) => (
              <li key={r.id}>
                <button
                  onMouseDown={(e) => {
                    e.preventDefault();
                    onNavigate(r.slug);
                    setShowResults(false);
                  }}
                  className="flex w-full items-center justify-between gap-3 border-b border-bronze-700/20 px-4 py-3 text-left transition-colors last:border-0 hover:bg-ink-800/80"
                >
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm text-parchment-100">
                      {r.name}
                    </p>
                    <p className="truncate text-xs text-parchment-400">
                      {r.game_name}
                    </p>
                  </div>
                  <DifficultySkulls difficulty={r.difficulty ?? 0} size="sm" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {showResults && !loading && query.trim().length >= 2 && results.length === 0 && (
        <div className="absolute z-30 mt-2 w-full rounded-lg border border-bronze-700/40 bg-ink-850/95 px-4 py-6 text-center shadow-2xl backdrop-blur-md animate-fade-in">
          <p className="font-serif text-sm text-parchment-400">
            No boss bears that name in the records.
          </p>
        </div>
      )}
    </div>
  );
}
