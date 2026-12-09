# Quickstart: Validasi Mahjong Hong Kong MVP

Panduan menjalankan dan memvalidasi hasil. Bukan panduan implementasi.

## Prasyarat

- Node 22 dan npm
- Layar uji: lebar 360, 390, 414 piksel, dua orientasi

## Perintah

```bash
npm install
npm test          # seluruh test aturan harus hijau
npm run dev       # buka di browser HP atau lewat devtools mode perangkat
npm run build     # opsional; build produksi boleh dijalankan di platform hosting
```

## Skenario validasi

### V1. Ronde bisa diselesaikan (US1, SC-001)

1. Buka aplikasi, lewati panduan.
2. Tarik dan buang tile sampai ronde berakhir.
3. Harapan: ronde berakhir dengan salah satu dari tiga hasil (pemain menang, bot menang,
   dinding habis), dan tombol untuk memulai ronde baru muncul.

### V2. Langkah ilegal ditolak (FR-006, FR-008, SC-003)

1. Pada fase `discard`, coba buang tile yang tidak ada di tangan (lewat test unit, bukan UI).
2. Deklarasikan menang dengan tangan yang jelas tidak sah.
3. Harapan: state tidak berubah, pesan penolakan muncul dalam bahasa Indonesia.

### V3. Deteksi menang benar (FR-007, SC-005)

1. `npm test -- win`.
2. Harapan: seluruh kasus positif lulus (4 set + pasang, tujuh pasang, tiga belas yatim) dan
   seluruh kasus negatif ditolak, termasuk seri yang melintasi batas suit dan tangan dengan
   lebih dari 4 tile sejenis.

### V4. Pemain baru tidak tersesat (US2, SC-001)

1. Beri tiga orang yang belum pernah main mahjong akses aplikasi tanpa penjelasan.
2. Harapan: ketiganya menyelesaikan satu ronde. Kalau ada yang berhenti, catat di titik mana
   dan perbaiki panduan atau label.

### V5. Tata letak di HP (US3, FR-016, FR-017, SC-004)

1. Buka di enam kombinasi (360/390/414 × portrait/landscape).
2. Harapan: tidak ada tile atau tombol terpotong, tidak ada scroll horizontal, tidak perlu
   zoom, dan setiap target sentuh minimal 44x44 piksel.

### V6. Rotasi di tengah ronde (Edge Case)

1. Mulai ronde di portrait, putar ke landscape di tengah giliran.
2. Harapan: state tidak hilang dan tata letak menyesuaikan.

## Bukti yang harus dikumpulkan

- Output `npm test` hijau
- Tangkapan layar enam kombinasi ukuran dan orientasi
- Catatan hasil uji tiga pemain baru, termasuk titik kebingungan bila ada
