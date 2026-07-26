export interface Game {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  tagline: string | null;
  color: string | null;
  sort_order: number;
}

export interface Boss {
  id: string;
  game_id: string;
  slug: string;
  name: string;
  game_name: string;
  location: string | null;
  difficulty: number | null;
  description: string | null;
  weaknesses: string[];
  resistances: string[];
  weapons: string[];
  spells: string[];
  talismans: string[];
  armor: string[];
  flasks: string[];
  strategy: string[];
  search_aliases: string[];
}

export interface BossSearchResult {
  id: string;
  slug: string;
  name: string;
  game_name: string;
  game_slug: string;
  game_color: string | null;
  difficulty: number | null;
  description: string | null;
}
