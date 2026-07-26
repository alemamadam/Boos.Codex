import { useEffect, useState } from 'react';
import { SearchBar } from './SearchBar';
import { GameSigil } from './GameSigil';
import { fetchGames } from '@/lib/games';
import type { Game } from '@/lib/types';
import { Skull, ScrollText } from 'lucide-react';

interface HomeScreenProps {
  onNavigate: (slug: string) => void;
  onSelectGame: (gameSlug: string | null) => void;
  gameFilter: string | null;
}

export function HomeScreen({ onNavigate, onSelectGame, gameFilter }: HomeScreenProps) {
  const [games, setGames] = useState<Game[]>([]);

  useEffect(() => {
    fetchGames().then(setGames);
  }, []);

  return (
    <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 py-16">
      {/* Title crest */}
      <div className="mb-10 flex flex-col items-center text-center animate-fade-in-up">
        <Skull className="mb-5 h-12 w-12 text-bronze-500 text-glow-bronze animate-ember-flicker" strokeWidth={1} />
        <h1 className="font-display text-4xl font-semibold tracking-rune text-parchment-50 text-glow-soft sm:text-5xl md:text-6xl">
          BOSS ADVISOR
        </h1>
        <p className="mt-3 max-w-md font-serif text-base italic text-parchment-400 sm:text-lg">
          Seek the fallen. Learn their weaknesses. Claim victory.
        </p>
      </div>

      {/* Central search rune */}
      <div className="w-full max-w-xl animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <SearchBar onNavigate={onNavigate} gameFilter={gameFilter} />
        <p className="mt-3 text-center text-xs text-parchment-500/70">
          Try: “how do I beat Malenia?” or “Ornstein and Smough”
        </p>
      </div>

      {/* Rune divider */}
      <div className="rune-divider my-12 w-full max-w-md animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <ScrollText className="h-4 w-4" strokeWidth={1.5} />
      </div>

      {/* Game sigils */}
      <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-8 sm:gap-x-10 animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
        {games.map((g) => (
          <GameSigil
            key={g.id}
            game={g}
            active={gameFilter === g.slug}
            onClick={() =>
              onSelectGame(gameFilter === g.slug ? null : g.slug)
            }
          />
        ))}
      </div>

      {gameFilter && (
        <button
          onClick={() => onSelectGame(null)}
          className="mt-10 font-serif text-sm text-bronze-400 underline-offset-4 transition-colors hover:text-bronze-300 hover:underline animate-fade-in"
        >
          Clear game filter
        </button>
      )}

      {/* Footer */}
      <footer className="absolute bottom-6 left-0 right-0 text-center">
        <p className="font-serif text-xs text-parchment-500/50">
          A community utility · Free & ad-free · For the tarnished, by the tarnished
        </p>
      </footer>
    </div>
  );
}
