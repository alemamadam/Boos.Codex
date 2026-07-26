import type { Game } from '@/lib/types';

interface GameSigilProps {
  game: Game;
  active: boolean;
  onClick: () => void;
}

export function GameSigil({ game, active, onClick }: GameSigilProps) {
  const accent = game.color ?? '#b8923f';
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col items-center gap-3"
      aria-pressed={active}
    >
      <div
        className={`relative grid h-20 w-20 place-items-center rounded-full border transition-all duration-300 sm:h-24 sm:w-24 ${
          active
            ? 'border-opacity-100 scale-105'
            : 'border-bronze-700/30 group-hover:border-bronze-600/60 group-hover:scale-105'
        }`}
        style={{
          borderColor: active ? accent : undefined,
          boxShadow: active
            ? `0 0 24px ${accent}40, inset 0 0 16px ${accent}20`
            : undefined,
          background:
            'radial-gradient(circle at center, rgba(28,24,20,0.9), rgba(15,13,11,0.95))',
        }}
      >
        {/* Rotating rune ring */}
        <div
          className={`absolute inset-1 rounded-full sigil-ring transition-opacity duration-500 ${
            active ? 'opacity-100 animate-glow-pulse' : 'opacity-30 group-hover:opacity-60'
          }`}
        />
        {/* Short name monogram */}
        <span
          className="relative z-10 font-display text-lg font-semibold tracking-rune transition-colors duration-300 sm:text-xl"
          style={{ color: active ? accent : '#c9b585' }}
        >
          {game.short_name}
        </span>
      </div>
      <div className="text-center">
        <p
          className={`font-display text-xs tracking-wide transition-colors duration-300 sm:text-sm ${
            active ? 'text-parchment-100' : 'text-parchment-400 group-hover:text-parchment-200'
          }`}
        >
          {game.name}
        </p>
        <p className="mt-0.5 text-[10px] italic text-parchment-500/70 sm:text-xs">
          {game.tagline}
        </p>
      </div>
    </button>
  );
}
