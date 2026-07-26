import type { BossSearchResult, Boss } from './types';
import {
  localSearchBosses,
  localFetchBossBySlug,
  localFetchBossesByGame,
} from './bossData';

export async function searchBosses(
  query: string,
  gameSlug?: string | null,
): Promise<BossSearchResult[]> {
  return localSearchBosses(query, gameSlug);
}

export async function fetchBossBySlug(slug: string): Promise<Boss | null> {
  return localFetchBossBySlug(slug);
}

export async function fetchBossesByGame(gameSlug: string): Promise<BossSearchResult[]> {
  return localFetchBossesByGame(gameSlug);
}

export async function fetchAllBosses(): Promise<BossSearchResult[]> {
  return localSearchBosses('', null);
}
