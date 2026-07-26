import { Skull } from 'lucide-react';

interface DifficultySkullsProps {
  difficulty: number;
  size?: 'sm' | 'md' | 'lg';
}

export function DifficultySkulls({ difficulty, size = 'md' }: DifficultySkullsProps) {
  const sizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };
  const iconSize = sizes[size];
  return (
    <div className="flex items-center gap-0.5" title={`Difficulty ${difficulty}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Skull
          key={i}
          className={`${iconSize} ${
            i <= difficulty
              ? 'text-ember-500 drop-shadow-[0_0_3px_rgba(168,51,32,0.5)]'
              : 'text-ink-600'
          }`}
          strokeWidth={1.5}
          fill={i <= difficulty ? 'currentColor' : 'none'}
        />
      ))}
    </div>
  );
}
