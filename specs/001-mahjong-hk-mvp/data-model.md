# Data Model: Mahjong Hong Kong MVP

Model konseptual, tanpa detail implementasi bahasa. Nama field memakai istilah domain.

## Tile

| Field | Keterangan | Aturan |
|---|---|---|
| `suit` | `man`, `pin`, `sou`, `wind`, `dragon` | wajib salah satu |
| `rank` | 1-9 untuk suit angka; 1-4 angin; 1-3 naga | harus dalam rentang suit-nya |

Total 34 jenis, masing-masing 4 lembar, jadi deck 136 tile. Tidak ada bunga dan musim.

## Hand

Kumpulan tile milik satu pemain.

- Saat menunggu giliran: tepat 13 tile.
- Setelah menarik, sebelum membuang: tepat 14 tile.
- Tangan menang: 14 tile yang memenuhi salah satu dari tiga bentuk menang.

## Wall

Sisa tile yang belum dibagikan. Menyusut satu setiap giliran. Saat kosong dan belum ada
pemenang, ronde berakhir seri.

## Player

| Field | Keterangan |
|---|---|
| `seat` | `east`, `south`, `west`, `north` |
| `kind` | `human` atau `bot` |
| `hand` | daftar tile milik pemain |
| `discards` | tile yang sudah dibuang pemain ini, berurutan |

## Round

State tunggal yang menjadi sumber kebenaran satu ronde.

| Field | Keterangan |
|---|---|
| `wall` | daftar tile tersisa |
| `players` | empat pemain dengan urutan tetap |
| `activeSeat` | pemain yang sedang mendapat giliran |
| `phase` | `draw` (menunggu tarik), `discard` (menunggu buang), `finished` |
| `lastDiscard` | tile terakhir yang dibuang beserta pemainnya |
| `result` | kosong selama ronde berjalan; berisi pemenang atau `draw` saat selesai |

## Action

Perintah yang mengubah state. Kontrak lengkapnya ada di `contracts/actions.md`.

## Transisi State

```text
createRound
   │
   ▼
phase=draw ──draw──▶ phase=discard ──discard──▶ phase=draw (pemain berikutnya)
                          │
                          └──declareWin──▶ phase=finished (result=win)

phase=draw ──wall kosong──▶ phase=finished (result=draw)
```

Aturan transisi:

1. `draw` hanya sah pada `phase=draw`; menambah tepat satu tile dari `wall` ke tangan pemain
   aktif.
2. `discard` hanya sah pada `phase=discard`; tile harus ada di tangan pemain aktif; setelah
   dibuang tangan kembali 13 dan giliran pindah ke pemain berikutnya dengan `phase=draw`.
3. `declareWin` hanya sah pada `phase=discard` dan hanya bila tangan memenuhi syarat menang.
   Bila tidak sah, state tidak berubah dan aksi ditolak dengan alasan.
4. Aksi apa pun pada `phase=finished` ditolak.
5. Setelah `wall` habis pada akhir giliran tanpa pemenang, `phase=finished` dengan
   `result=draw`.

## Aturan validasi yang harus diuji

- Deck selalu 136 tile dan tiap jenis tepat 4.
- Tidak ada pemain yang bisa memiliki tile lebih dari 4 dari jenis yang sama.
- Pembuangan tile yang tidak dipegang selalu ditolak.
- Deklarasi menang dengan tangan tidak sah selalu ditolak tanpa mengubah state.
- Jumlah tile di tangan, dinding, dan buangan selalu konsisten dengan 136 sepanjang ronde.
