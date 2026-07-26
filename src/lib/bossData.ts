import type { Game, Boss, BossSearchResult } from './types';

export const GAMES: Game[] = [
  { id: 'g-er', slug: 'elden-ring', name: 'Elden Ring', short_name: 'ER', tagline: 'Rise, Tarnished', color: '#c9a55c', sort_order: 1 },
  { id: 'g-ds1', slug: 'dark-souls', name: 'Dark Souls', short_name: 'DS1', tagline: 'Prepare to Die', color: '#8a6d3b', sort_order: 2 },
  { id: 'g-ds2', slug: 'dark-souls-2', name: 'Dark Souls II', short_name: 'DS2', tagline: 'Go Beyond Death', color: '#6b7a5a', sort_order: 3 },
  { id: 'g-ds3', slug: 'dark-souls-3', name: 'Dark Souls III', short_name: 'DS3', tagline: 'Embrace the Dark', color: '#9a7b4f', sort_order: 4 },
  { id: 'g-des', slug: 'demons-souls', name: "Demon's Souls", short_name: 'DeS', tagline: 'A Soul Once Lost', color: '#7a5c3e', sort_order: 5 },
  { id: 'g-bb', slug: 'bloodborne', name: 'Bloodborne', short_name: 'BB', tagline: 'Hunt Your Nightmares', color: '#8a3b3b', sort_order: 6 },
  { id: 'g-sek', slug: 'sekiro', name: 'Sekiro: Shadows Die Twice', short_name: 'Sekiro', tagline: 'Shadows Die Twice', color: '#b03a2e', sort_order: 7 },
];

export const STOP_WORDS = new Set(['the', 'and', 'to', 'of', 'a', 'in', 'for', 'is', 'on', 'with']);

export const BOSSES: Boss[] = [
  // ===== Elden Ring =====
  {
    id: 'b-malenia', game_id: 'g-er', slug: 'malenia', name: 'Malenia, Blade of Miquella', game_name: 'Elden Ring',
    location: 'Elphael, Brace of the Haligtree', difficulty: 5,
    description: 'The most infamous blade in the Lands Between. Unmatched aggression, self-healing, and the dreaded Waterfowl Dance.',
    weaknesses: ['Bleed', 'Frost', 'Stagger', 'Fire'], resistances: ['Scarlet Rot', 'Poison'],
    weapons: ['Rivers of Blood (Bleed)', 'Moonveil Katana', "Bloodhound's Fang", "Mohgwyn's Sacred Spear"],
    spells: ['Comet Azur (ranged burst)', 'Rotten Breath', 'Golden Vow (buff)'],
    talismans: ['Crimson Amber Medallion +2', 'Ritual Shield Talisman', "Lord of Blood's Exultation", 'Green Turtle Talisman'],
    armor: ['Bull-Goat Set (poise)', 'White Mask (bleed synergy)'],
    flasks: ['Crimson Tears', 'Opaline Hardtear', 'Spoolsplitter Tear'],
    strategy: [
      'Bait Waterfowl Dance by keeping mid-distance; dodge inward on the first flurry',
      'Bleed builds melt her HP — proc Hemorrhage fast',
      'Use a Spirit Ash (Mimic Tear) to split aggro',
      'Phase 2: cure Scarlet Rot with Flame Cleanse Me; stay close to punish blooms',
    ],
    search_aliases: ['malenia blade of miquella', 'waterfowl', 'goddess of rot', "miquella's blade"],
  },
  {
    id: 'b-radahn', game_id: 'g-er', slug: 'radahn', name: 'Starscourge Radahn', game_name: 'Elden Ring',
    location: 'Redmane Castle, Caelid', difficulty: 4,
    description: 'A mighty warrior who held the stars. Festival boss with gravity arrows and meteor slam.',
    weaknesses: ['Bleed', 'Frost', 'Stagger'], resistances: ['Magic'],
    weapons: ["Bloodhound's Fang", 'Rivers of Blood', 'Greatsword (Colossal)'],
    spells: ['Rock Sling', 'Meteorite of Astel'],
    talismans: ['Crimson Amber Medallion +2', 'Great-Jar Arsenal', 'Ritual Shield Talisman'],
    armor: ['Bull-Goat Set'],
    flasks: ['Crimson Tears', 'Greenburst Crystal Tear'],
    strategy: [
      'Stay on horseback for phase 1 to dodge arrows',
      'Bring Torrent for the meteor phase',
      'Stagger with jump attacks when he charges gravity',
    ],
    search_aliases: ['starscourge', 'radahn festival', 'redmane'],
  },
  {
    id: 'b-margit', game_id: 'g-er', slug: 'margit', name: 'Margit, the Fell Omen', game_name: 'Elden Ring',
    location: 'Stormveil Castle', difficulty: 2,
    description: 'The first major gatekeeper. Punishes impatience with delayed combos and holy daggers.',
    weaknesses: ['Stagger', 'Fire'], resistances: ['Holy'],
    weapons: ["Bloodhound's Fang", "Lord of Blood's Fang", 'Broadsword + Bloodflame Blade'],
    spells: ['Catch Flame', 'Flame Sling'],
    talismans: ['Axe Talisman', 'Crimson Amber Medallion'],
    armor: ['Knight Armor Set'],
    flasks: ['Crimson Tears', 'Greenburst Crystal Tear'],
    strategy: [
      'Wait out his delayed attacks — do not roll early',
      "Use Margit's Shackle to stun him briefly",
      'Summon the NPC helper outside the fog gate',
    ],
    search_aliases: ['margit fell omen', 'stormveil', 'first boss'],
  },
  {
    id: 'b-mohg', game_id: 'g-er', slug: 'mohg', name: 'Mohg, Lord of Blood', game_name: 'Elden Ring',
    location: 'Mohgwyn Palace', difficulty: 5,
    description: 'Lord of Blood. His phase 2 Nihil ritual drains HP unless countered with the purifying crystal tear.',
    weaknesses: ['Bleed', 'Fire', 'Stagger'], resistances: ['Scarlet Rot', 'Poison'],
    weapons: ['Rivers of Blood', "Mohgwyn's Sacred Spear", "Bloodhound's Fang"],
    spells: ['Flame Cleanse Me', 'Golden Vow'],
    talismans: ["Lord of Blood's Exultation", 'Crimson Amber Medallion +2'],
    armor: ['White Mask Set', 'Raptor Set'],
    flasks: ['Purifying Crystal Tear (MUST for Nihil)', 'Crimson Tears'],
    strategy: [
      'Use the Purifying Crystal Tear to break the Nihil ritual',
      'Bleed him before phase 2',
      'Stay close to punish his bloodboon casts',
    ],
    search_aliases: ['mohg lord of blood', 'mohgwyn', 'nihil', 'bloodlord'],
  },
  {
    id: 'b-godrick', game_id: 'g-er', slug: 'godrick', name: 'Godrick the Grafted', game_name: 'Elden Ring',
    location: 'Stormveil Castle', difficulty: 2,
    description: 'A cowardly lord who grafts the limbs of the defeated onto himself. Phase 2 adds a dragon arm.',
    weaknesses: ['Stagger', 'Bleed', 'Fire'], resistances: ['Holy'],
    weapons: ["Bloodhound's Fang", 'Stormhawk Axe', 'Longsword + Bloodflame Blade'],
    spells: ['Flame Sling', 'Glintstone Pebble'],
    talismans: ['Axe Talisman', 'Crimson Amber Medallion'],
    armor: ['Knight Armor Set'],
    flasks: ['Crimson Tears', 'Greenburst Crystal Tear'],
    strategy: [
      'Use Stormhawk Deenh for wind attacks',
      'Summon Nepheli outside the fog gate',
      'Attack his grafted arm in phase 2',
    ],
    search_aliases: ['godrick the grafted', 'stormveil', 'grafted'],
  },
  {
    id: 'b-rennala', game_id: 'g-er', slug: 'rennala', name: 'Rennala, Queen of the Full Moon', game_name: 'Elden Ring',
    location: 'Raya Lucaria Academy', difficulty: 2,
    description: 'The head of the Academy. Phase 1 is a puzzle fight among her students; phase 2 is a magic duel.',
    weaknesses: ['Stagger', 'Physical'], resistances: ['Magic'],
    weapons: ['Moonveil Katana', 'Bloodhound’s Fang', 'Lordsworn’s Straight Sword'],
    spells: ['Thops’s Barrier', 'Carian Piercer'],
    talismans: ['Magic Scorpio Charm', 'Spelldrake Talisman'],
    armor: ['Spellblade Set'],
    flasks: ['Crimson Tears', 'Magic-Shrouding Cracked Tear'],
    strategy: [
      'Phase 1: kill the three glowing students to stagger her',
      'Phase 2: dodge her Full Moon spell and punish recovery',
      'Use a spirit ash to distract her summons',
    ],
    search_aliases: ['rennala queen of the full moon', 'raya lucaria', 'full moon'],
  },

  // ===== Dark Souls =====
  {
    id: 'b-ornstein-smough', game_id: 'g-ds1', slug: 'ornstein-smough', name: 'Dragonslayer Ornstein & Executioner Smough', game_name: 'Dark Souls',
    location: 'Anor Londo', difficulty: 5,
    description: 'The legendary duo. Slaying one supercharges the survivor. Ornstein is fast lightning, Smough is heavy lightning.',
    weaknesses: ['Fire', 'Stagger'], resistances: ['Lightning'],
    weapons: ["Quelaag's Furysword", 'Lightning Spear +5', 'Zweihander'],
    spells: ['Great Fireball', 'Lightning Spear (miracle)'],
    talismans: ['Ring of Favor and Protection', 'Cloranthy Ring'],
    armor: ['Giant Armor Set (poise)', 'Black Iron Set'],
    flasks: ['Estus Flask +7', 'Green Blossom'],
    strategy: [
      'Kill Smough first to fight a weaker super Ornstein',
      "Ornstein's lightning dash is dodgeable with timing",
      'Use the pillars to break line of sight',
    ],
    search_aliases: ['ornstein and smough', 'anor londo', 'dragonslayer', 'executioner'],
  },
  {
    id: 'b-artorias', game_id: 'g-ds1', slug: 'artorias', name: 'Knight Artorias', game_name: 'Dark Souls',
    location: 'Oolacile Township', difficulty: 4,
    description: 'A once-noble knight corrupted by the Abyss. Relentless aggression and a devastating charge.',
    weaknesses: ['Stagger', 'Fire'], resistances: ['Magic'],
    weapons: ['Greatsword of Artorias', "Quelaag's Furysword", 'Zweihander'],
    spells: ['Great Fireball', 'Sunlight Spear'],
    talismans: ['Ring of Favor and Protection', 'Wolf Ring'],
    armor: ['Giant Armor Set'],
    flasks: ['Estus Flask +7', 'Green Blossom'],
    strategy: [
      'Break his guard with two-handed attacks',
      'Dodge his leap-slam to the side, not back',
      'Heal when he powers up his blade',
    ],
    search_aliases: ['artorias the abysswalker', 'oolacile', 'knight artorias'],
  },
  {
    id: 'b-gwyn', game_id: 'g-ds1', slug: 'gwyn', name: 'Gwyn, Lord of Cinder', game_name: 'Dark Souls',
    location: 'Kiln of the First Flame', difficulty: 4,
    description: 'The final boss. A tragic swordsman who sacrifices everything to keep the Age of Fire alive.',
    weaknesses: ['Stagger', 'Fire'], resistances: ['Fire'],
    weapons: ["Quelaag's Furysword", 'Black Knight Sword', 'Zweihander'],
    spells: ['Sunlight Spear', 'Great Fireball'],
    talismans: ['Ring of Favor and Protection', 'Fire Witch Ring'],
    armor: ['Black Iron Set', 'Giant Set'],
    flasks: ['Estus Flask +7', 'Fire resistant gear'],
    strategy: [
      'Parry his attacks for massive ripostes',
      'Wear fire-resistant armor despite him being Lord of Cinder',
      'Stay close and punish his grab recovery',
    ],
    search_aliases: ['gwyn lord of cinder', 'kiln', 'final boss', 'first flame'],
  },
  {
    id: 'b-quelaag', game_id: 'g-ds1', slug: 'quelaag', name: 'Chaos Witch Quelaag', game_name: 'Dark Souls',
    location: 'Blighttown', difficulty: 3,
    description: 'A half-spider witch who spews lava and fire. A rite of passage for new Undead.',
    weaknesses: ['Magic', 'Stagger'], resistances: ['Fire'],
    weapons: ['Lightning Spear +5', 'Estoc', 'Drake Sword'],
    spells: ['Soul Arrow', 'Great Soul Arrow'],
    talismans: ['Ring of Favor and Protection', 'Fire Witch Ring'],
    armor: ['Crimson Set', 'Black Iron Set'],
    flasks: ['Estus Flask +5', 'Fire resistant gear'],
    strategy: [
      'Dodge her lava sprays laterally',
      'Attack her human body, not the spider',
      'Use the bonfire right before the fog gate',
    ],
    search_aliases: ['quelaag', 'chaos witch', 'blighttown', 'spider'],
  },
  {
    id: 'b-manus', game_id: 'g-ds1', slug: 'manus', name: 'Manus, Father of the Abyss', game_name: 'Dark Souls',
    location: 'Oolacile Township (DLC)', difficulty: 5,
    description: 'The primeval human, origin of the Abyss. Fast, relentless, with devastating dark magic.',
    weaknesses: ['Stagger', 'Fire'], resistances: ['Dark'],
    weapons: ['Greatsword of Artorias', 'Zweihander', 'Black Knight Sword'],
    spells: ['Great Fireball', 'Sunlight Spear'],
    talismans: ['Ring of Favor and Protection', 'Covenant of Artorias (silver pendant)'],
    armor: ['Giant Armor Set', 'Crimson Set'],
    flasks: ['Estus Flask +7', 'Green Blossom'],
    strategy: [
      'Use the Silver Pendant to repel his dark magic',
      'Dodge his leap-slam sideways',
      'Stay close to bait his melee combo and punish recovery',
    ],
    search_aliases: ['manus father of the abyss', 'primeval human', 'oolacile dlc'],
  },

  // ===== Dark Souls II =====
  {
    id: 'b-fume-knight', game_id: 'g-ds2', slug: 'fume-knight', name: 'Fume Knight', game_name: 'Dark Souls II',
    location: 'Brume Tower', difficulty: 5,
    description: 'A relentless duelist with a fast straight sword and a devastating ultra greatsword phase 2.',
    weaknesses: ['Stagger', 'Magic'], resistances: ['Fire', 'Dark'],
    weapons: ['Ice Rapier', 'Black Knight Halberd', 'Thorned Greatsword'],
    spells: ['Soul Spear', 'Crystal Soul Spear'],
    talismans: ['Ring of Blades +2', 'Third Dragon Ring'],
    armor: ["Havel's Set", 'Black Witch Set'],
    flasks: ['Estus Flask +10', 'Amber Herb'],
    strategy: [
      'Smelt his UGS phase with magic',
      'Dodge his straight sword combo to the side',
      'Avoid fire and dark damage',
    ],
    search_aliases: ['fume knight', 'brume tower', 'raime', 'raime the fume knight'],
  },
  {
    id: 'b-sir-alonne', game_id: 'g-ds2', slug: 'sir-alonne', name: 'Sir Alonne', game_name: 'Dark Souls II',
    location: 'Memory of the Old Iron King', difficulty: 4,
    description: 'A honorable samurai who bows before the fight. His iaido-style draws are lightning-fast.',
    weaknesses: ['Stagger', 'Magic'], resistances: ['Fire'],
    weapons: ['Ice Rapier', 'Black Knight Halberd', 'Thorned Greatsword'],
    spells: ['Soul Spear', 'Crystal Soul Spear'],
    talismans: ['Ring of Blades +2', 'Third Dragon Ring'],
    armor: ["Havel's Set", 'Black Witch Set'],
    flasks: ['Estus Flask +10', 'Amber Herb'],
    strategy: [
      'Parry his iaido draw for a riposte',
      'Stay at mid-range to bait his dashes',
      'He bows if you fight honorably — no healing mid-fight',
    ],
    search_aliases: ['sir alonne', 'old iron king', 'samurai', 'iaido'],
  },
  {
    id: 'b-ruin-sentinels', game_id: 'g-ds2', slug: 'ruin-sentinels', name: 'Ruin Sentinels', game_name: 'Dark Souls II',
    location: 'Lost Bastille', difficulty: 3,
    description: 'Three sentinel warriors fought in sequence. Their shields block frontal attacks.',
    weaknesses: ['Stagger', 'Lightning'], resistances: ['Magic'],
    weapons: ['Lightning Spear +5', 'Mace', 'Halberd'],
    spells: ['Lightning Spear (miracle)', 'Great Lightning Spear'],
    talismans: ['Ring of Blades +2', 'Steel Protection Ring'],
    armor: ["Havel's Set", 'Knight Set'],
    flasks: ['Estus Flask +10', 'Life Protection Ring'],
    strategy: [
      'Fight them one at a time on the platform',
      'Break their guard with two-handed strikes',
      'Use lightning damage',
    ],
    search_aliases: ['ruin sentinels', 'lost bastille', 'three sentinels'],
  },
  {
    id: 'b-velstadt', game_id: 'g-ds2', slug: 'velstadt', name: 'Velstadt, the Royal Aegis', game_name: 'Dark Souls II',
    location: 'Undead Crypt', difficulty: 4,
    description: 'A towering royal guard who buffs with dark magic in phase 2.',
    weaknesses: ['Stagger', 'Lightning'], resistances: ['Dark', 'Magic'],
    weapons: ['Lightning Spear +5', 'Greatsword', 'Mace'],
    spells: ['Great Lightning Spear', 'Sunlight Blade'],
    talismans: ['Ring of Blades +2', 'Dark Quartz Ring'],
    armor: ["Havel's Set", 'Black Witch Set'],
    flasks: ['Estus Flask +10', 'Amber Herb'],
    strategy: [
      'Two-hand to break his poise',
      'Dodge his dark orb barrage sideways',
      'Use lightning buffs on your weapon',
    ],
    search_aliases: ['velstadt', 'royal aegis', 'undead crypt'],
  },

  // ===== Dark Souls III =====
  {
    id: 'b-soul-of-cinder', game_id: 'g-ds3', slug: 'soul-of-cinder', name: 'Soul of Cinder', game_name: 'Dark Souls III',
    location: 'Kiln of the First Flame', difficulty: 4,
    description: 'The final boss. A composite of every Lord of Cinder who ever linked the Flame, including Gwyn himself.',
    weaknesses: ['Stagger', 'Bleed'], resistances: ['Fire', 'Lightning'],
    weapons: ["Friede's Great Scythe", 'Lothric Knight Sword + Sharp', 'Onyx Blade'],
    spells: ['Sunlight Spear', 'Crystal Soul Spear'],
    talismans: ['Ring of Favor +3', 'Priestess Ring', 'Chloranthy Ring +3'],
    armor: ['Black Knight Set', 'Cathedral Knight Set'],
    flasks: ['Estus Flask +15', 'Ember'],
    strategy: [
      'Adapt to his 5 phase-1 styles',
      'Phase 2 is Gwyn — parry his combos',
      'Bleed builds shred him',
    ],
    search_aliases: ['soul of cinder', 'final boss', 'kiln', 'gwyn echo'],
  },
  {
    id: 'b-nameless-king', game_id: 'g-ds3', slug: 'nameless-king', name: 'Nameless King', game_name: 'Dark Souls III',
    location: 'Archdragon Peak', difficulty: 5,
    description: 'A god of war riding a storm drake. Phase 1 is the drake, phase 2 is the man.',
    weaknesses: ['Stagger', 'Dark'], resistances: ['Lightning', 'Fire'],
    weapons: ['Dragonslayer Swordspear', 'Onyx Blade', "Friede's Great Scythe"],
    spells: ['Sunlight Spear', 'Deep Soul'],
    talismans: ['Ring of Favor +3', 'Thunder Stoneplate Ring', 'Chloranthy Ring'],
    armor: ['Black Knight Set', 'Cathedral Knight Set'],
    flasks: ['Estus Flask +15', 'Ember'],
    strategy: [
      'Lock onto the drake, not the rider',
      'Dodge lightning to the side',
      'Phase 2: punish his dive recovery',
    ],
    search_aliases: ['nameless king', 'archdragon', 'storm drake', 'firstborn'],
  },
  {
    id: 'b-sister-friede', game_id: 'g-ds3', slug: 'sister-friede', name: 'Sister Friede', game_name: 'Dark Souls III',
    location: 'Painted World of Ariandel', difficulty: 5,
    description: 'A three-phase fight ending in an icy boss-slaying cutscene. Phase 3 is Father Ariandel + Friede.',
    weaknesses: ['Bleed', 'Stagger', 'Fire'], resistances: ['Frost'],
    weapons: ["Friede's Great Scythe", 'Onyx Blade', 'Warden Twinblades (Bleed)'],
    spells: ['Black Flame', 'Chaos Bed Vestiges'],
    talismans: ['Ring of Favor +3', 'Chloranthy Ring +3', 'Carthus Milkring'],
    armor: ['Black Knight Set', 'Cathedral Knight Set'],
    flasks: ['Estus Flask +15', 'Ember'],
    strategy: [
      'Bleed her fast in phase 1',
      'Phase 2: kill Friede first',
      'Phase 3: dodge the icicle wave and the jumping slam',
    ],
    search_aliases: ['sister friede', 'ariandel', 'painted world', 'father ariandel'],
  },
  {
    id: 'b-midir', game_id: 'g-ds3', slug: 'midir', name: 'Darkeater Midir', game_name: 'Dark Souls III',
    location: 'Ringed City', difficulty: 5,
    description: 'A massive dragon with immense HP. Resistant to dark, weak to lightning and stagger.',
    weaknesses: ['Lightning', 'Stagger'], resistances: ['Dark', 'Fire'],
    weapons: ['Lightning Stake', 'Lothric Knight Greatsword + Lightning Blade', 'Dragonslayer Swordspear'],
    spells: ['Sunlight Spear', 'Lightning Storm'],
    talismans: ['Ring of Favor +3', 'Thunder Stoneplate Ring', 'Chloranthy Ring'],
    armor: ['Black Knight Set', 'Cathedral Knight Set'],
    flasks: ['Estus Flask +15', 'Ember'],
    strategy: [
      'Stay in front of him to bait head slams',
      'Use lightning damage, NOT dark',
      'Hit his head for stagger — do not attack his legs',
    ],
    search_aliases: ['darkeater midir', 'midir', 'ringed city', 'dragon'],
  },
  {
    id: 'b-pontiff', game_id: 'g-ds3', slug: 'pontiff', name: 'Pontiff Sulyvahn', game_name: 'Dark Souls III',
    location: 'Irithyll of the Boreal Valley', difficulty: 4,
    description: 'A scheming pontiff who wields twin blades and summons a clone of himself in phase 2.',
    weaknesses: ['Stagger', 'Fire'], resistances: ['Dark'],
    weapons: ['Profaned Greatsword', 'Greatsword of Judgement', 'Dark Sword'],
    spells: ['Crystal Soul Spear', 'Great Fireball'],
    talismans: ['Ring of Favor +3', 'Chloranthy Ring', 'Pontiff’s Right/Left Eye'],
    armor: ['Black Iron Set', 'Cathedral Knight Set'],
    flasks: ['Estus Flask +15', 'Ember'],
    strategy: [
      'Kill his clone first to reduce pressure',
      'Parry his slow overhead swing',
      'Dodge his glide-thrust to the side',
    ],
    search_aliases: ['pontiff sulyvahn', 'irithyll', 'sulyvahn', 'pontiff'],
  },

  // ===== Demon's Souls =====
  {
    id: 'b-flamelurker', game_id: 'g-des', slug: 'flamelurker', name: 'Flamelurker', game_name: "Demon's Souls",
    location: 'Stonefang Tunnel', difficulty: 4,
    description: "A fiery beast that grows more aggressive as its HP drops. The source of the Hard Demon's Soul.",
    weaknesses: ['Magic', 'Water'], resistances: ['Fire'],
    weapons: ['Magic Weapon + Crescent Falchion', 'Kilij', 'Dragon Bone Smasher'],
    spells: ['Soul Ray', 'Firestorm'],
    talismans: ['Ring of Magical Nature', "Thief's Ring"],
    armor: ['Wizard Set', 'Gloom Set'],
    flasks: ['Spice', 'Full Moon Grass'],
    strategy: [
      'Use magic — he is weak to it',
      'Stay at mid-range and bait his slam',
      'Heal when he leaps away',
    ],
    search_aliases: ['flamelurker', 'stonefang', 'hard demon soul'],
  },
  {
    id: 'b-maneater', game_id: 'g-des', slug: 'maneater', name: 'Maneater', game_name: "Demon's Souls",
    location: 'Tower of Latria', difficulty: 5,
    description: 'A winged demon fought on a narrow bridge. Often considered the hardest boss in the game due to knock-off risk.',
    weaknesses: ['Magic', 'Fire'], resistances: ['Physical'],
    weapons: ['Crescent Falchion +5', 'Kilij', 'Magic Weapon buffed'],
    spells: ['Soul Ray', 'Firestorm'],
    talismans: ["Thief's Ring", 'Ring of Magical Nature'],
    armor: ['Gloom Set', 'Wizard Set'],
    flasks: ['Spice', 'Full Moon Grass'],
    strategy: [
      'Fight near the brazier to avoid knock-off',
      "Use Thief's Ring to keep aggro on one",
      'Ranged magic is safest',
    ],
    search_aliases: ['maneater', 'tower of latria', 'winged demon', 'knock off'],
  },
  {
    id: 'b-false-king', game_id: 'g-des', slug: 'false-king', name: 'False King Allant', game_name: "Demon's Souls",
    location: 'Boletarian Palace', difficulty: 5,
    description: 'The final boss. A skilled swordsman with a devastating soul-suck grab and explosive shockwaves.',
    weaknesses: ['Stagger', 'Magic'], resistances: ['Fire'],
    weapons: ['Crescent Falchion +5', 'Kilij', 'Dragon Bone Smasher'],
    spells: ['Soul Ray', 'Firestorm'],
    talismans: ["Thief's Ring", 'Ring of Magical Nature'],
    armor: ['Gloom Set', 'Wizard Set'],
    flasks: ['Spice', 'Full Moon Grass'],
    strategy: [
      'Parry his thrust for a riposte',
      'Dodge his soul-suck grab at all costs',
      'Stay close to punish his recovery',
    ],
    search_aliases: ['false king allant', 'boletarian palace', 'final boss', 'allant'],
  },
  {
    id: 'b-old-monk', game_id: 'g-des', slug: 'old-monk', name: 'Old Monk', game_name: "Demon's Souls",
    location: 'Tower of Latria', difficulty: 4,
    description: 'A unique boss — he summons another player (or a black phantom NPC) to fight you as his puppet.',
    weaknesses: ['Stagger', 'Magic'], resistances: ['Fire'],
    weapons: ['Crescent Falchion +5', 'Kilij', 'Magic Weapon buffed'],
    spells: ['Soul Ray', 'Firestorm'],
    talismans: ["Thief's Ring", 'Ring of Magical Nature'],
    armor: ['Gloom Set', 'Wizard Set'],
    flasks: ['Spice', 'Full Moon Grass'],
    strategy: [
      'The real boss is the phantom — kill it to win',
      "Use Thief's Ring to control aggro",
      'Head armor drops from the phantom',
    ],
    search_aliases: ['old monk', 'tower of latria', 'puppet', 'phantom'],
  },

  // ===== Bloodborne =====
  {
    id: 'b-ludwig', game_id: 'g-bb', slug: 'ludwig', name: 'Ludwig, the Accursed / Holy Blade', game_name: 'Bloodborne',
    location: "Hunter's Nightmare", difficulty: 5,
    description: 'A tragic beast who regains his knightly composure in phase 2 with a holy blade.',
    weaknesses: ['Serrated', 'Fire', 'Bolt'], resistances: ['Arcane'],
    weapons: ['Saw Cleaver + Fire/Bolt Paper', 'Whirligig Saw', "Ludwig's Holy Blade"],
    spells: ['Call Beyond', 'Blacksky Eye'],
    talismans: ['Beast Blood Pellet', 'Clawmark', 'Heir Rune'],
    armor: ['Crowfeather Set', 'Charred Hunter Set'],
    flasks: ['Blood Vials', 'Fire/Bolt Paper'],
    strategy: [
      'Serrated weapons deal bonus beast damage',
      'Phase 2: dodge his holy blade combos sideways',
      'Stay under him in phase 1',
    ],
    search_aliases: ['ludwig the accursed', 'holy blade', 'hunters nightmare', 'first hunter'],
  },
  {
    id: 'b-orphan', game_id: 'g-bb', slug: 'orphan', name: 'Orphan of Kos', game_name: 'Bloodborne',
    location: 'Fishing Hamlet', difficulty: 5,
    description: 'A relentless, fast, and aggressive newborn born from the corpse of Kos. Considered the hardest boss in Bloodborne.',
    weaknesses: ['Serrated', 'Bolt', 'Fire'], resistances: ['Arcane'],
    weapons: ['Saw Cleaver + Bolt Paper', 'Whirligig Saw', 'Beast Cutter'],
    spells: ['Blacksky Eye', 'Accursed Brew', 'Call Beyond'],
    talismans: ['Beast Blood Pellet', 'Clawmark', 'Heir Rune'],
    armor: ['Crowfeather Set', 'Charred Hunter Set'],
    flasks: ['Blood Vials', 'Bolt Paper'],
    strategy: [
      'Dodge his placenta-slam shockwaves',
      'Stay close to bait his melee combo',
      'Phase 2: watch for his flying plunge',
    ],
    search_aliases: ['orphan of kos', 'fishing hamlet', 'kos', 'newborn'],
  },
  {
    id: 'b-lady-maria', game_id: 'g-bb', slug: 'lady-maria', name: 'Lady Maria of the Astral Clocktower', game_name: 'Bloodborne',
    location: 'Astral Clocktower', difficulty: 4,
    description: 'A skilled hunter who awakens her blood magic across three escalating phases.',
    weaknesses: ['Serrated', 'Fire', 'Bolt'], resistances: ['Arcane'],
    weapons: ['Saw Cleaver + Fire Paper', 'Burial Blade', 'Blade of Mercy'],
    spells: ['Blacksky Eye', 'Accursed Brew', 'Old Hunter Bone'],
    talismans: ['Beast Blood Pellet', 'Clawmark', 'Heir Rune'],
    armor: ['Crowfeather Set', 'Charred Hunter Set'],
    flasks: ['Blood Vials', 'Fire Paper'],
    strategy: [
      'Parry her thrusts with gunshots for visceral attacks',
      'Dodge her blood magic sideways',
      'Phase 3: stay close to avoid ranged blood',
    ],
    search_aliases: ['lady maria', 'astral clocktower', 'clocktower', 'hunter maria'],
  },
  {
    id: 'b-gascoigne', game_id: 'g-bb', slug: 'gascoigne', name: 'Father Gascoigne', game_name: 'Bloodborne',
    location: 'Central Yharnam', difficulty: 3,
    description: 'Your first hunter. A brutal tutorial who transforms into a beast at half HP.',
    weaknesses: ['Serrated', 'Fire'], resistances: ['Arcane'],
    weapons: ['Saw Cleaver + Fire Paper', 'Hunter Axe', 'Threaded Cane'],
    spells: ['Fire Paper', 'Oil Urn', 'Molotov Cocktail'],
    talismans: ['Beast Blood Pellet', 'Clawmark'],
    armor: ['Crowfeather Set', 'Hunter Set'],
    flasks: ['Blood Vials', 'Fire Paper', 'Molotovs'],
    strategy: [
      'Use the music box to stun him briefly',
      'Parry his gunshots and melee for viscerals',
      'Phase 2: keep distance from his beast leaps',
    ],
    search_aliases: ['father gascoigne', 'central yharnam', 'first hunter', 'gascoigne'],
  },

  // ===== Sekiro =====
  {
    id: 'b-genichiro', game_id: 'g-sek', slug: 'genichiro', name: 'Genichiro, Way of Tomoe', game_name: 'Sekiro',
    location: 'Ashina Castle', difficulty: 4,
    description: 'A master swordsman who tests your deflection mastery. His lightning reversal is the key lesson.',
    weaknesses: ['Mist Raven', 'Posture damage'], resistances: ['None'],
    weapons: ['Kusabimaru (default)', 'Mortal Blade (later)'],
    spells: ['Mist Raven: Flame Vent', 'Shinobi Firecracker'],
    talismans: ['Gokan Sugar', 'Ako Sugar'],
    armor: ['Shinobi Prosthetic tools only'],
    flasks: ['Pellets', 'Snap Seeds'],
    strategy: [
      'Deflect his combos — do not dodge-spam',
      'Lightning Reversal: jump and attack mid-air when he sparks',
      'Mikiri Counter his thrust',
    ],
    search_aliases: ['genichiro', 'way of tomoe', 'ashina castle', 'lightning reversal'],
  },
  {
    id: 'b-owl', game_id: 'g-sek', slug: 'owl', name: 'Owl (Father)', game_name: 'Sekiro',
    location: 'Hirata Estate', difficulty: 5,
    description: 'Your foster father. A shinobi who fights dirty with firecrackers, smoke, and a massive sword.',
    weaknesses: ['Mist Raven', 'Posture damage'], resistances: ['Fire'],
    weapons: ['Kusabimaru', 'Mortal Blade'],
    spells: ['Shinobi Firecracker', 'Mist Raven: Flame Vent'],
    talismans: ['Gokan Sugar', 'Ako Sugar'],
    armor: ['Shinobi Prosthetic tools only'],
    flasks: ['Pellets', 'Snap Seeds'],
    strategy: [
      'Deflect his overhead slam for big posture damage',
      'Mikiri Counter his shadowrush thrust',
      'Use Mist Raven to dodge his firecrackers',
    ],
    search_aliases: ['owl father', 'hirata estate', 'great shinobi owl', 'foster father'],
  },
  {
    id: 'b-isshin', game_id: 'g-sek', slug: 'isshin', name: 'Isshin, the Sword Saint', game_name: 'Sekiro',
    location: 'Ashina Castle (final)', difficulty: 5,
    description: 'The final boss. A legendary swordsman across three phases — spear, lightning, and a final fiery duel.',
    weaknesses: ['Mist Raven', 'Posture damage'], resistances: ['Fire'],
    weapons: ['Kusabimaru', 'Mortal Blade'],
    spells: ['Mist Raven: Flame Vent', 'Shinobi Firecracker'],
    talismans: ['Gokan Sugar', 'Ako Sugar'],
    armor: ['Shinobi Prosthetic tools only'],
    flasks: ['Pellets', 'Snap Seeds'],
    strategy: [
      'Phase 1: deflect his spear and Mikiri his thrust',
      'Phase 2: Lightning Reversal his bolts',
      'Phase 3: stay aggressive — his posture recovers if you back off',
    ],
    search_aliases: ['isshin the sword saint', 'sword saint', 'final boss', 'ashina'],
  },
  {
    id: 'b-demon-of-hatred', game_id: 'g-sek', slug: 'demon-of-hatred', name: 'Demon of Hatred', game_name: 'Sekiro',
    location: 'Ashina Outskirts', difficulty: 5,
    description: 'A Bloodborne-style beast in a deflect-focused game. Plays by different rules than the rest of Sekiro.',
    weaknesses: ['Fire', 'Posture damage'], resistances: ['None'],
    weapons: ['Kusabimaru', 'Malcontent (finger whistle)'],
    spells: ['Malcontent: Finger Whistle', 'Flame Vent', 'Loaded Umbrella'],
    talismans: ['Gokan Sugar', 'Ako Sugar'],
    armor: ['Shinobi Prosthetic tools only'],
    flasks: ['Pellets', 'Snap Seeds'],
    strategy: [
      'Use Loaded Umbrella to block his fire blasts',
      'Malcontent stuns him for free hits',
      'Stay under him and dodge his stomps',
    ],
    search_aliases: ['demon of hatred', 'ashina outskirts', 'hatred', 'beast'],
  },
];

const GAME_MAP = new Map(GAMES.map((g) => [g.id, g]));

export function localSearchBosses(query: string, gameSlug?: string | null): BossSearchResult[] {
  const cleaned = query.toLowerCase().replace(/[^\w\s'-]/g, ' ').trim();
  if (!cleaned) return [];
  const words = cleaned.split(/\s+/).filter((w) => w.length > 1 && !STOP_WORDS.has(w));
  if (words.length === 0) return [];

  const scored = BOSSES.map((b) => {
    const game = GAME_MAP.get(b.game_id);
    const haystack = [
      b.name.toLowerCase(),
      b.game_name.toLowerCase(),
      ...b.search_aliases.map((a) => a.toLowerCase()),
      ...b.weaknesses.map((w) => w.toLowerCase()),
    ].join(' ');
    let score = 0;
    for (const w of words) {
      if (b.name.toLowerCase().includes(w)) score += 5;
      if (b.search_aliases.some((a) => a.toLowerCase().includes(w))) score += 3;
      if (b.game_name.toLowerCase().includes(w)) score += 2;
      if (haystack.includes(w)) score += 1;
    }
    return { boss: b, game, score };
  })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12);

  return scored.map((r) => ({
    id: r.boss.id,
    slug: r.boss.slug,
    name: r.boss.name,
    game_name: r.boss.game_name,
    game_slug: r.game?.slug ?? '',
    game_color: r.game?.color ?? null,
    difficulty: r.boss.difficulty,
    description: r.boss.description,
  })).filter((r) => !gameSlug || r.game_slug === gameSlug);
}

export function localFetchBossBySlug(slug: string): Boss | null {
  return BOSSES.find((b) => b.slug === slug) ?? null;
}

export function localFetchBossesByGame(gameSlug: string): BossSearchResult[] {
  return BOSSES
    .filter((b) => GAME_MAP.get(b.game_id)?.slug === gameSlug)
    .sort((a, b) => (b.difficulty ?? 0) - (a.difficulty ?? 0))
    .map((b) => {
      const game = GAME_MAP.get(b.game_id);
      return {
        id: b.id,
        slug: b.slug,
        name: b.name,
        game_name: b.game_name,
        game_slug: game?.slug ?? '',
        game_color: game?.color ?? null,
        difficulty: b.difficulty,
        description: b.description,
      };
    });
}