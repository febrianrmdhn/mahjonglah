/** Tile mahjong Hong Kong: 3 suit angka + angin + naga, total 136 lembar. */

export type Suit = "man" | "pin" | "sou" | "wind" | "dragon";

export interface Tile {
  suit: Suit;
  /** man/pin/sou: 1-9; wind: 1-4 (East, South, West, North); dragon: 1-3 */
  rank: number;
}

export const ANGIN = ["East", "South", "West", "North"] as const;
export const NAGA = ["Red", "Green", "White"] as const;

/** 34 jenis tile; urutan array ini adalah indeks 0..33 yang dipakai di seluruh logika. */
export const TILE_KINDS: readonly Tile[] = [
  ...Array.from({ length: 9 }, (_, i) => ({ suit: "man" as const, rank: i + 1 })),
  ...Array.from({ length: 9 }, (_, i) => ({ suit: "pin" as const, rank: i + 1 })),
  ...Array.from({ length: 9 }, (_, i) => ({ suit: "sou" as const, rank: i + 1 })),
  ...Array.from({ length: 4 }, (_, i) => ({ suit: "wind" as const, rank: i + 1 })),
  ...Array.from({ length: 3 }, (_, i) => ({ suit: "dragon" as const, rank: i + 1 })),
];

export const JUMLAH_JENIS = TILE_KINDS.length;

export function tileIndex(tile: Tile): number {
  switch (tile.suit) {
    case "man":
      return tile.rank - 1;
    case "pin":
      return 9 + tile.rank - 1;
    case "sou":
      return 18 + tile.rank - 1;
    case "wind":
      return 27 + tile.rank - 1;
    case "dragon":
      return 31 + tile.rank - 1;
  }
}

export function indexToTile(index: number): Tile {
  const tile = TILE_KINDS[index];
  if (!tile) throw new Error(`indeks tile tidak valid: ${index}`);
  return tile;
}

/** Deck lengkap: 34 jenis x 4 lembar = 136. */
export function createDeck(): Tile[] {
  const deck: Tile[] = [];
  for (const tile of TILE_KINDS) {
    for (let i = 0; i < 4; i += 1) deck.push({ ...tile });
  }
  return deck;
}

/** Fisher-Yates; rng dioper supaya logika tetap murni dan test deterministik. */
export function shuffle(items: Tile[], rng: () => number): Tile[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function countTiles(tiles: readonly Tile[]): number[] {
  const counts = Array.from({ length: JUMLAH_JENIS }, () => 0);
  for (const tile of tiles) counts[tileIndex(tile)] += 1;
  return counts;
}

export function nameOf(tile: Tile): string {
  if (tile.suit === "wind") return `Angin ${ANGIN[tile.rank - 1]}`;
  if (tile.suit === "dragon") return `Naga ${NAGA[tile.rank - 1]}`;
  const suit = tile.suit === "man" ? "Man" : tile.suit === "pin" ? "Pin" : "Sou";
  return `${tile.rank} ${suit}`;
}

export function sortHand(hand: readonly Tile[]): Tile[] {
  return [...hand].sort((a, b) => tileIndex(a) - tileIndex(b));
}

/**
 * Urutkan tangan untuk ditampilkan tanpa kehilangan indeks aslinya.
 * UI memakai ini supaya tile yang diketuk benar-benar tile yang dibuang,
 * karena posisi di state tidak selalu urut.
 */
export function urutTetapIndeks(hand: readonly Tile[]): { tile: Tile; indeks: number }[] {
  return hand
    .map((tile, indeks) => ({ tile, indeks }))
    .sort((a, b) => tileIndex(a.tile) - tileIndex(b.tile) || a.indeks - b.indeks);
}
