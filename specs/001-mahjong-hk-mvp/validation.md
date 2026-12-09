# Catatan Validasi

Bukti uji manual dan otomatis, dikumpulkan sambil mengerjakan task. Format mengikuti
`quickstart.md`.

## Otomatis (setiap kali `npm test`)

| Berkas | Isi | Status |
|---|---|---|
| `src/game/tiles.test.ts` | 136 tile, tiap jenis 4 lembar, indeks bolak-balik, kocok deterministik, `urutTetapIndeks` | lulus |
| `src/game/win.test.ts` | 4 set + pasang, tujuh pasang, tiga belas yatim, lima kasus negatif | lulus |
| `src/game/state.test.ts` | transisi tiap fase, lima kode penolakan, konservasi tile, dinding habis | lulus |
| `src/game/bots.test.ts` | bot hanya membuang tile yang dipegang, deterministik, mendeklarasikan menang bila sah | lulus |
| `src/game/layering.test.ts` | `src/game/` tidak menyentuh React, `src/ui/`, atau API browser | lulus |

Jumlah akhir: **60 test, 5 berkas, semua lulus**. `tsc -b`, `oxlint src`, dan `vite build`
juga bersih.

## V1: satu ronde penuh bisa diselesaikan

Dijalankan di Chromium dengan emulasi layar 390x844, memakai skrip yang menekan tombol
sesuai giliran sampai ronde berakhir.

Hasil:

- 21 kali tarik, 21 kali buang oleh pemain, tanpa satu pun klik yang tertolak.
- Dinding turun dari 84 ke 0 tile.
- Ronde berakhir dengan pesan "Ronde berakhir seri" karena dinding habis.
- Tidak ada error di konsol (`window.onerror` dan `unhandledrejection` kosong).
- Tombol "Ronde Baru" mengembalikan permainan ke 84 tile di dinding, 13 tile di tangan,
  dan panel hasil hilang.

Status: **lulus**.

## V2: langkah ilegal tidak bisa dilakukan

Antarmuka sekarang menutup jalur ilegal sejak awal:

- Tombol "Tarik Tile" mati kecuali fase `draw` dan giliran pemain.
- Tile hanya bisa diketuk saat fase `discard` dan giliran pemain.
- Tombol "Saya Menang" mati kecuali tangan benar-benar sudah memenuhi syarat menang.

Lima kode penolakan di `contracts/actions.md` tetap ada sebagai lapisan kedua dan diuji
di `state.test.ts`: `WRONG_PHASE`, `WRONG_SEAT`, `TILE_NOT_IN_HAND`, `NOT_A_WINNING_HAND`,
`EMPTY_WALL`.

Status: **lulus** (lewat kombinasi tombol mati di UI dan test lapisan state).

## Cacat yang ditemukan saat validasi

1. **Tile yang diketuk bisa berbeda dengan tile yang dibuang.** Tangan pemain diurutkan
   untuk ditampilkan, tetapi aksi `discard` memakai indeks pada array state yang tidak
   terurut. Diperbaiki dengan `urutTetapIndeks()` yang membawa indeks asli, ditambah tiga
   test. Tanpa perbaikan ini pemain akan membuang tile yang salah dan menyalahkan game.
2. **Tombol "Saya Menang" menyala padahal tangan belum menang.** Pemain baru mengira
   dirinya menang lalu mendapat pesan penolakan. Sekarang tombol hanya aktif bila
   `adalahMenang()` benar.
3. **Judul halaman dan `lang` masih warisan template** (`vs`, `lang="en"`). Sudah diganti
   jadi "Mahjong Hong Kong" dan `lang="id"`.
4. **Aset tile belum dipakai.** Versi pertama menampilkan nama tile sebagai teks, sehingga
   "Angin North" bercampur dengan label Indonesia dan memakan tiga baris. Sekarang tile
   memakai SVG asli dari `FluffyStuff/riichi-mahjong-tiles` (public domain).
