import { GAMES } from './bossData';
import type { Game } from './types';

export async function fetchGames(): Promise<Game[]> {
  return [...GAMES].sort((a, b) => a.sort_order - b.sort_order);
}

export { GAMES };
