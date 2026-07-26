import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Swords,
  Wand2,
  Shield,
  Shirt,
  FlaskRound,
  MapPin,
  ScrollText,
  Flame,
  ShieldAlert,
} from 'lucide-react';
import { fetchBossBySlug } from '@/lib/search';
import type { Boss } from '@/lib/types';
import { DifficultySkulls } from './DifficultySkulls';

interface BossDetailProps {
  slug: string;
  onBack: () => void;
}

interface LoadoutSectionProps {
  icon: React.ReactNode;
  title: string;
  items: string[];
  accent?: string;
}

function LoadoutSection({ icon, title, items, accent = 'text-bronze-400' }: LoadoutSectionProps) {
  if (!items || items.length === 0) return null;
  return (
    <div className="gothic-card ornate-corners rounded-lg p-5 animate-fade-in-up">
      <div className="mb-3 flex items-center gap-2.5">
        <span className={accent}>{icon}</span>
        <h3 className="font-display text-sm font-semibold tracking-wide text-parchment-100">
          {title}
        </h3>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 font-serif text-sm text-parchment-200"
          >
            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bronze-600" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BossDetail({ slug, onBack }: BossDetailProps) {
  const [boss, setBoss] = useState<Boss | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    setBoss(null);
    fetchBossBySlug(slug).then((b) => {
      if (b) setBoss(b);
      else setError(true);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <div className="flex flex-col items-center gap-4 text-parchment-400">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-bronze-700/40 border-t-bronze-500" />
          <p className="font-serif text-sm italic">Consulting the records…</p>
        </div>
      </div>
    );
  }

  if (error || !boss) {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <div className="gothic-card max-w-md rounded-lg p-8 text-center">
          <p className="font-display text-lg text-parchment-100">No record of this foe.</p>
          <p className="mt-2 font-serif text-sm text-parchment-400">
            This boss has not yet been catalogued.
          </p>
          <button
            onClick={onBack}
            className="mt-6 inline-flex items-center gap-2 font-serif text-sm text-bronze-400 transition-colors hover:text-bronze-300"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            Return
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto min-h-screen max-w-3xl px-4 py-10">
      {/* Back */}
      <button
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 font-serif text-sm text-parchment-400 transition-colors hover:text-bronze-300 animate-fade-in"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Return to the index
      </button>

      {/* Boss header */}
      <div className="gothic-card ornate-corners relative overflow-hidden rounded-xl p-8 animate-fade-in-up">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(184,146,63,0.12), transparent)',
          }}
        />
        <div className="relative">
          <p className="mb-2 font-display text-xs uppercase tracking-rune text-bronze-500">
            {boss.game_name}
          </p>
          <h1 className="font-display text-3xl font-semibold text-parchment-50 text-glow-soft sm:text-4xl">
            {boss.name}
          </h1>
          {boss.location && (
            <p className="mt-3 flex items-center gap-2 font-serif text-sm italic text-parchment-400">
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
              {boss.location}
            </p>
          )}
          <div className="mt-4 flex items-center gap-4">
            <DifficultySkulls difficulty={boss.difficulty ?? 0} size="lg" />
            <span className="font-serif text-xs text-parchment-500">
              Difficulty {boss.difficulty}/5
            </span>
          </div>
          {boss.description && (
            <p className="mt-5 max-w-2xl font-serif text-base leading-relaxed text-parchment-200">
              {boss.description}
            </p>
          )}

          {/* Weaknesses & resistances */}
          <div className="mt-6 flex flex-wrap gap-6">
            {boss.weaknesses.length > 0 && (
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-display text-xs uppercase tracking-wide text-ember-400">
                  <Flame className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Weaknesses
                </p>
                <div className="flex flex-wrap gap-2">
                  {boss.weaknesses.map((w) => (
                    <span
                      key={w}
                      className="rounded border border-ember-500/40 bg-ember-500/10 px-2.5 py-1 font-serif text-xs text-ember-400"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {boss.resistances.length > 0 && (
              <div>
                <p className="mb-2 flex items-center gap-1.5 font-display text-xs uppercase tracking-wide text-parchment-500">
                  <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Resistances
                </p>
                <div className="flex flex-wrap gap-2">
                  {boss.resistances.map((r) => (
                    <span
                      key={r}
                      className="rounded border border-ink-600 bg-ink-800/60 px-2.5 py-1 font-serif text-xs text-parchment-400"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Loadout grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <LoadoutSection
          icon={<Swords className="h-4 w-4" strokeWidth={1.5} />}
          title="Weapons"
          items={boss.weapons}
        />
        <LoadoutSection
          icon={<Wand2 className="h-4 w-4" strokeWidth={1.5} />}
          title="Spells & Incantations"
          items={boss.spells}
        />
        <LoadoutSection
          icon={<Shield className="h-4 w-4" strokeWidth={1.5} />}
          title="Talismans & Rings"
          items={boss.talismans}
        />
        <LoadoutSection
          icon={<Shirt className="h-4 w-4" strokeWidth={1.5} />}
          title="Armor Sets"
          items={boss.armor}
        />
        <LoadoutSection
          icon={<FlaskRound className="h-4 w-4" strokeWidth={1.5} />}
          title="Flasks & Physick"
          items={boss.flasks}
        />
        <LoadoutSection
          icon={<ScrollText className="h-4 w-4" strokeWidth={1.5} />}
          title="Strategy Tips"
          items={boss.strategy}
          accent="text-ember-400"
        />
      </div>

      <div className="mt-12 mb-6 text-center">
        <p className="font-serif text-xs italic text-parchment-500/60">
          May the flames guide your blade.
        </p>
      </div>
    </div>
  );
}
