/** Bot sederhana: buang tile paling tidak berguna. Fungsi murni, rng dioper. */
import { JUMLAH_JENIS, tileIndex } from "./tiles";
import type { Tile } from "./tiles";
import { adalahMenang } from "./win";
import type { Action, RoundState, Seat } from "./state";

/**
 * Skor kegunaan satu tile dalam tangan: makin tinggi makin sayang dibuang.
 * Kembar dihitung paling besar, lalu tetangga dekat (seri), lalu tetangga jauh.
 */
export function skorTile(hand: readonly Tile[], index: number): number {
  const counts = Array.from({ length: JUMLAH_JENIS }, () => 0);
  for (const tile of hand) counts[tileIndex(tile)] += 1;

  const tile = hand[index];
  const idx = tileIndex(tile);
  const kembar = counts[idx] - 1;
  let skor = kembar * 6;

  const suitAngka = tile.suit === "man" || tile.suit === "pin" || tile.suit === "sou";
  if (suitAngka) {
    const posisi = idx % 9;
    for (const jarak of [1, 2]) {
      if (posisi - jarak >= 0 && counts[idx - jarak] > 0) skor += jarak === 1 ? 3 : 1;
      if (posisi + jarak <= 8 && counts[idx + jarak] > 0) skor += jarak === 1 ? 3 : 1;
    }
  }
  return skor;
}

/** Pilih indeks tile yang akan dibuang: skor terendah, tie-break pakai rng. */
export function pilihBuang(hand: readonly Tile[], rng: () => number): number {
  if (hand.length === 0) throw new Error("tangan kosong");
  const skor = hand.map((_, i) => skorTile(hand, i));
  const minimum = Math.min(...skor);
  const kandidat = skor.flatMap((s, i) => (s === minimum ? [i] : []));
  if (kandidat.length === 1) return kandidat[0];
  return kandidat[Math.floor(rng() * kandidat.length)];
}

/**
 * Aksi yang diambil bot pada fase sekarang.
 * Pada fase draw, bot selalu menarik. Pada fase discard, bot menang bila bisa,
 * kalau tidak membuang tile terlemah.
 */
export function langkahBot(state: RoundState, seat: Seat, rng: () => number): Action {
  if (state.phase === "draw") return { type: "draw", seat };

  const pemain = state.players.find((p) => p.seat === seat);
  if (!pemain) throw new Error(`seat tidak dikenal: ${seat}`);
  if (adalahMenang(pemain.hand)) return { type: "declareWin", seat };

  return { type: "discard", seat, tileIndex: pilihBuang(pemain.hand, rng) };
}
