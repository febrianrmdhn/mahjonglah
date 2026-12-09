/** Deteksi tangan menang aturan Hong Kong. */
import { countTiles, JUMLAH_JENIS } from "./tiles";
import type { Tile } from "./tiles";

/** Pecah sisa tile menjadi set lengkap (seri atau triplet). */
function bisaJadiSet(counts: number[]): boolean {
  const pertama = counts.findIndex((n) => n > 0);
  if (pertama === -1) return true;

  if (counts[pertama] >= 3) {
    counts[pertama] -= 3;
    const ok = bisaJadiSet(counts);
    counts[pertama] += 3;
    if (ok) return true;
  }

  const suitAngka = pertama < 27;
  const posisi = pertama % 9;
  if (suitAngka && posisi <= 6 && counts[pertama + 1] > 0 && counts[pertama + 2] > 0) {
    counts[pertama] -= 1;
    counts[pertama + 1] -= 1;
    counts[pertama + 2] -= 1;
    const ok = bisaJadiSet(counts);
    counts[pertama] += 1;
    counts[pertama + 1] += 1;
    counts[pertama + 2] += 1;
    if (ok) return true;
  }
  return false;
}

/** Empat set ditambah satu pasang. */
export function adalahTanganStandar(counts: number[]): boolean {
  for (let i = 0; i < JUMLAH_JENIS; i += 1) {
    if (counts[i] < 2) continue;
    counts[i] -= 2;
    const menang = bisaJadiSet(counts);
    counts[i] += 2;
    if (menang) return true;
  }
  return false;
}

/** Tujuh pasang: 14 tile menjadi tepat 7 pasang, tanpa set. */
export function adalahTujuhPasang(tiles: readonly Tile[]): boolean {
  if (tiles.length !== 14) return false;
  const counts = countTiles(tiles);
  let pasang = 0;
  for (const n of counts) {
    if (n === 0) continue;
    if (n % 2 !== 0) return false;
    pasang += n / 2;
  }
  return pasang === 7;
}

/** Tiga belas yatim: 1 dan 9 tiap suit, semua angin dan naga, plus satu kembar. */
export function adalahTigaBelasYatim(tiles: readonly Tile[]): boolean {
  if (tiles.length !== 14) return false;
  const counts = countTiles(tiles);
  const wajib = [0, 8, 9, 17, 18, 26, 27, 28, 29, 30, 31, 32, 33];
  let total = 0;
  for (const idx of wajib) {
    if (counts[idx] < 1) return false;
    total += counts[idx];
  }
  if (total !== 14) return false;
  let dobel = 0;
  for (let i = 0; i < counts.length; i += 1) {
    if (counts[i] === 0) continue;
    if (!wajib.includes(i)) return false;
    if (counts[i] === 2) dobel += 1;
    if (counts[i] > 2) return false;
  }
  return dobel === 1;
}

/** Apakah 14 tile ini tangan menang? */
export function adalahMenang(tiles: readonly Tile[]): boolean {
  if (tiles.length !== 14) return false;
  if (adalahTujuhPasang(tiles)) return true;
  if (adalahTigaBelasYatim(tiles)) return true;
  return adalahTanganStandar(countTiles(tiles));
}

/** Apakah 13 tile masih menunggu minimal satu tile untuk menang? */
export function punyaHarapan(tiles: readonly Tile[]): boolean {
  if (tiles.length !== 13) return false;
  const counts = countTiles(tiles);
  for (let i = 0; i < JUMLAH_JENIS; i += 1) {
    if (counts[i] >= 4) continue;
    counts[i] += 1;
    const menang = adalahTanganStandar(counts);
    counts[i] -= 1;
    if (menang) return true;
  }
  return false;
}
