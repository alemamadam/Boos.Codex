import { useMemo } from 'react';

const EMBER_COUNT = 26;

interface EmberSpec {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

export function AmbientBackground() {
  const embers = useMemo<EmberSpec[]>(() => {
    const specs: EmberSpec[] = [];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    for (let i = 0; i < EMBER_COUNT; i++) {
      specs.push({
        left: rand() * 100,
        size: 1 + rand() * 2.5,
        duration: 14 + rand() * 18,
        delay: rand() * -30,
        drift: (rand() - 0.5) * 60,
        opacity: 0.15 + rand() * 0.35,
      });
    }
    return specs;
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Layer 1: charcoal texture grain */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%222%22 stitchTiles=%22stitch%22/><feColorMatrix values=%220 0 0 0 0.09 0 0 0 0 0.08 0 0 0 0 0.06 0 0 0 0.5 0%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>")',
          backgroundSize: '200px 200px',
          opacity: 0.4,
          mixBlendMode: 'overlay',
        }}
      />

      {/* Layer 2: warm vignette glow from top */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 55% at 50% -8%, rgba(184,146,63,0.07), transparent 60%)',
        }}
      />

      {/* Layer 3: deep bottom crimson ember glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 45% at 50% 115%, rgba(122,31,31,0.08), transparent 65%)',
        }}
      />

      {/* Layer 4: faded weapon silhouettes */}
      {/* Greatsword — left side, vertical */}
      <div
        className="absolute"
        style={{
          left: '4%',
          top: '12%',
          width: '180px',
          height: '520px',
          opacity: 0.06,
          transform: 'rotate(-8deg)',
        }}
      >
        <GreatswordSilhouette />
      </div>

      {/* Coiled Estoc — right side, vertical */}
      <div
        className="absolute"
        style={{
          right: '6%',
          top: '8%',
          width: '140px',
          height: '560px',
          opacity: 0.05,
          transform: 'rotate(12deg)',
        }}
      >
        <EstocSilhouette />
      </div>

      {/* Broken Moonlight Greatsword — bottom center, diagonal */}
      <div
        className="absolute"
        style={{
          left: '38%',
          bottom: '-6%',
          width: '220px',
          height: '420px',
          opacity: 0.07,
          transform: 'rotate(-32deg)',
        }}
      >
        <BrokenMoonlightSilhouette />
      </div>

      {/* Shield — upper right area */}
      <div
        className="absolute"
        style={{
          right: '14%',
          top: '52%',
          width: '200px',
          height: '260px',
          opacity: 0.05,
          transform: 'rotate(-15deg)',
        }}
      >
        <ShieldSilhouette />
      </div>

      {/* Twin daggers — lower left */}
      <div
        className="absolute"
        style={{
          left: '16%',
          bottom: '8%',
          width: '120px',
          height: '320px',
          opacity: 0.05,
          transform: 'rotate(22deg)',
        }}
      >
        <DaggerSilhouette />
      </div>

      {/* Layer 5: floating embers */}
      <div className="absolute inset-0">
        {embers.map((e, i) => (
          <span
            key={i}
            className="ember"
            style={{
              left: `${e.left}%`,
              width: `${e.size}px`,
              height: `${e.size}px`,
              animationDuration: `${e.duration}s`,
              animationDelay: `${e.delay}s`,
              ['--drift' as string]: `${e.drift}px`,
              ['--ember-opacity' as string]: e.opacity,
            }}
          />
        ))}
      </div>

      {/* Layer 6: subtle dark vignette to keep edges moody */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 40%, rgba(0,0,0,0.55) 100%)',
        }}
      />
    </div>
  );
}

function GreatswordSilhouette() {
  return (
    <svg viewBox="0 0 100 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blade */}
      <path
        d="M48 8 L52 8 L54 210 L50 218 L46 210 Z"
        fill="#c9b585"
      />
      {/* Fuller groove */}
      <line x1="50" y1="20" x2="50" y2="200" stroke="#1a1612" strokeWidth="1.2" />
      {/* Crossguard */}
      <path d="M22 212 L78 212 L74 224 L26 224 Z" fill="#b8923f" />
      {/* Grip */}
      <rect x="46" y="224" width="8" height="48" fill="#7e6840" />
      {/* Pommel */}
      <circle cx="50" cy="278" r="7" fill="#b8923f" />
      {/* Crossguard detail */}
      <circle cx="22" cy="218" r="3" fill="#b8923f" />
      <circle cx="78" cy="218" r="3" fill="#b8923f" />
    </svg>
  );
}

function EstocSilhouette() {
  return (
    <svg viewBox="0 0 100 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Coiled blade — thin rapier with a wavy/coiled midsection */}
      <path
        d="M49 6 L51 6 L51 60 Q60 75 49 90 Q40 105 51 120 Q60 135 49 150 Q40 165 51 180 L51 210 L49 210 L49 180 Q40 165 49 150 Q60 135 49 120 Q40 105 49 90 Q60 75 49 60 Z"
        fill="#c9b585"
      />
      {/* Crossguard — swept rapier guard */}
      <path d="M28 210 L72 210 L68 222 L32 222 Z" fill="#9a7833" />
      <path d="M28 210 Q18 216 22 226" stroke="#9a7833" strokeWidth="2" fill="none" />
      <path d="M72 210 Q82 216 78 226" stroke="#9a7833" strokeWidth="2" fill="none" />
      {/* Grip */}
      <rect x="46" y="222" width="8" height="46" fill="#7e6840" />
      {/* Pommel */}
      <circle cx="50" cy="274" r="6" fill="#9a7833" />
    </svg>
  );
}

function BrokenMoonlightSilhouette() {
  return (
    <svg viewBox="0 0 100 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blade — broken, jagged break at ~60% height */}
      <path
        d="M46 8 L54 8 L56 150 L52 158 L48 158 L44 150 Z"
        fill="#7a9fb8"
      />
      {/* Jagged break */}
      <path
        d="M44 150 L56 150 L52 168 L48 162 L44 172 L40 158 Z"
        fill="#7a9fb8"
      />
      {/* Moonlight glow lines */}
      <line x1="50" y1="20" x2="50" y2="145" stroke="#a8c8e0" strokeWidth="1" opacity="0.7" />
      <line x1="50" y1="40" x2="50" y2="120" stroke="#c8dff0" strokeWidth="0.6" opacity="0.5" />
      {/* Crossguard */}
      <path d="M24 172 L76 172 L72 184 L28 184 Z" fill="#5a7a98" />
      {/* Grip — wrapped */}
      <rect x="46" y="184" width="8" height="52" fill="#4a6378" />
      {/* Pommel — crescent */}
      <path d="M44 240 Q50 250 56 240 Q52 252 50 252 Q48 252 44 240 Z" fill="#5a7a98" />
    </svg>
  );
}

function ShieldSilhouette() {
  return (
    <svg viewBox="0 0 100 130" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Heater shield outline */}
      <path
        d="M10 12 L90 12 L90 60 Q90 95 50 120 Q10 95 10 60 Z"
        fill="#3a3329"
        stroke="#b8923f"
        strokeWidth="1.5"
      />
      {/* Inner border */}
      <path
        d="M16 18 L84 18 L84 58 Q84 90 50 112 Q16 90 16 58 Z"
        fill="none"
        stroke="#9a7833"
        strokeWidth="0.8"
      />
      {/* Vertical center ridge */}
      <line x1="50" y1="18" x2="50" y2="112" stroke="#7e6840" strokeWidth="1.2" />
      {/* Horizontal crossbar */}
      <line x1="16" y1="50" x2="84" y2="50" stroke="#7e6840" strokeWidth="1" />
      {/* Boss */}
      <circle cx="50" cy="50" r="6" fill="#b8923f" />
      <circle cx="50" cy="50" r="3" fill="#7e6840" />
    </svg>
  );
}

function DaggerSilhouette() {
  return (
    <svg viewBox="0 0 100 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blade 1 */}
      <path d="M40 10 L46 10 L47 150 L43 158 L39 150 Z" fill="#c9b585" />
      {/* Blade 2 — crossed */}
      <path d="M54 10 L60 10 L61 150 L57 158 L53 150 Z" fill="#c9b585" />
      {/* Crossguards */}
      <path d="M32 158 L68 158 L66 166 L34 166 Z" fill="#9a7833" />
      {/* Grips */}
      <rect x="41" y="166" width="4" height="40" fill="#7e6840" />
      <rect x="55" y="166" width="4" height="40" fill="#7e6840" />
      {/* Pommels */}
      <circle cx="43" cy="210" r="3.5" fill="#9a7833" />
      <circle cx="57" cy="210" r="3.5" fill="#9a7833" />
    </svg>
  );
}
