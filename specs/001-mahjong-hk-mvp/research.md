# Research: Mahjong Hong Kong MVP

Phase 0. Semua keputusan teknis di bawah sudah dipilih; tidak ada NEEDS CLARIFICATION tersisa.

## R1. Sumber grafis tile

**Decision**: Pakai aset SVG dari `FluffyStuff/riichi-mahjong-tiles`, dengan syarat lisensi
diverifikasi lebih dulu dari berkas `LICENSE.md` di repo tersebut dan dicatat di
`docs/ASSETS.md`. Kalau lisensi tidak bisa dipastikan, ganti dengan SVG minimal buatan sendiri
(bentuk sederhana: angka + lambang suit) yang otomatis bebas atribusi.

**Rationale**: Asetnya berupa vektor, sudah mencakup 34 jenis tile yang dibutuhkan, dan
ukurannya ringan. README repo menyebut "public domain", tetapi catatan pihak ketiga
menyebutnya CC-BY 4.0, jadi statusnya harus dipastikan sendiri, bukan diasumsikan.

**Alternatives considered**:
- Menggambar sendiri semua tile: bebas masalah lisensi, tapi menambah pekerjaan desain dan
  memperlambat MVP.
- Set raster PNG: lebih berat dan pecah saat diperbesar di layar HP.
- Set berlisensi GPL: bertabrakan dengan rencana publikasi repo.

## R2. Manajemen state

**Decision**: `useReducer` bawaan React, dengan reducer murni yang memanggil fungsi di
`src/game/state.ts`.

**Rationale**: Konstitusi melarang UI mengubah state langsung dan menuntut aksi yang bisa
dicatat. `useReducer` memberi itu tanpa dependensi baru, sesuai prinsip Sederhana Dulu.

**Alternatives considered**:
- Zustand: enak, tapi satu dependensi tambahan untuk kebutuhan yang bisa dipenuhi bawaan.
- Context + useState: gampang bocor jadi mutasi langsung, rawan melanggar prinsip III.
- XState: state machine formal, berlebihan untuk satu ronde linear.

## R3. Strategi bot

**Decision**: Bot memakai heuristik "buang tile paling terisolasi": hitung untuk setiap tile
berapa banyak tetangga yang bisa membentuk seri atau pasangan, lalu buang yang skornya
terendah. Tie-break memakai `rng` yang dioper, bukan `Math.random`.

**Rationale**: Cukup masuk akal untuk dilihat manusia, tidak butuh pustaka shanten, dan tetap
fungsi murni. Konstitusi melarang `Math.random` langsung di logika aturan.

**Alternatives considered**:
- Bot acak penuh: paling murah, tapi terlihat bodoh dan merusak pengalaman pemain baru.
- Perhitungan shanten lengkap: benar secara teori, tapi puluhan kali lebih kompleks untuk
  nilai tambah yang kecil di MVP.
- Bot berbasis aturan tetap: rapuh saat tangan berubah bentuk.

## R4. Pengujian

**Decision**: Vitest untuk unit test `src/game/`. Tidak ada test end-to-end otomatis di MVP.

**Rationale**: Risiko terbesar ada di aturan, bukan di tata letak. Test E2E butuh browser
headless yang berat untuk mesin 1 GB.

**Alternatives considered**:
- Playwright: bagus untuk memverifikasi alur UI, tapi ditunda sampai UI stabil.

## R5. Tata letak responsif

**Decision**: Flexbox dan CSS `clamp()` untuk ukuran tile, dengan satu breakpoint orientasi.
Tidak memakai framework CSS.

**Rationale**: Papan mahjong pada dasarnya tiga baris horizontal; flexbox cukup. Framework CSS
menambah ukuran bundel dan aturan yang tidak dipakai.

**Alternatives considered**:
- Tailwind: cepat, tapi menambah toolchain dan ukuran build untuk satu layar.
- CSS Grid: juga layak, tapi lebih rumit untuk barisan tile yang menyusut di layar sempit.

## R6. Struktur paket dan alur build

**Decision**: Satu paket Vite. Build produksi dijalankan di platform hosting, bukan di mesin
pengembangan.

**Rationale**: Mesin pengembangan 1 GB RAM. `vite build` pada proyek sekecil ini masih mungkin,
tapi tidak dijadikan syarat harian.

**Alternatives considered**:
- Monorepo terpisah untuk `game` dan `ui`: pemisahan lebih tegas, tapi berlebihan untuk satu
  paket kecil; batas lapisan sudah ditegakkan lewat aturan impor dan test.
