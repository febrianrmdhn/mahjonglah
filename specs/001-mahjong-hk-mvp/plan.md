# Implementation Plan: Mahjong Hong Kong MVP lawan bot

**Branch**: `001-mahjong-hk-mvp` | **Date**: 2026-12-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-mahjong-hk-mvp/spec.md`

## Summary

Membangun satu ronde mahjong Hong Kong yang bisa diselesaikan di browser HP: pemain melawan
tiga bot, menarik dan membuang tile, deteksi menang untuk tiga bentuk tangan, dan kondisi
akhir ronde. Pendekatan teknis: seluruh aturan sebagai fungsi murni di `src/game/`, UI React
hanya membaca state dan mengirim aksi, tanpa backend dan tanpa penyimpanan.

## Technical Context

**Language/Version**: TypeScript 5.x, mode strict

**Primary Dependencies**: Vite, React 19, Vitest. Tidak ada pustaka state, tidak ada pustaka
UI, tidak ada router.

**Storage**: Tidak ada. Seluruh state ronde hidup di memori selama tab terbuka.

**Testing**: Vitest, dengan test untuk setiap aturan di `src/game/*.test.ts`.

**Target Platform**: Browser HP modern (Safari iOS 16+, Chrome Android 110+), portrait dan
landscape, lebar 360 sampai 414 piksel.

**Project Type**: Aplikasi web satu paket (single project), tanpa backend.

**Performance Goals**: Halaman bisa dimainkan dalam 2 detik pada koneksi 4G; respons terhadap
tap di bawah 100 ms; tidak ada frame drop saat giliran bot berjalan.

**Constraints**: Dev machine 1 GB RAM, jadi dev server harus ringan dan build produksi
dijalankan di platform hosting. Tanpa hover, area sentuh minimal 44x44 piksel.

**Scale/Scope**: Satu ronde, empat pemain, 136 tile, sekitar 8 komponen UI.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Prinsip | Status | Bukti rencana |
|---|---|---|
| I. Logika Murni | LULUS | `src/game/` hanya berisi fungsi murni; `rng` dioper sebagai parameter; tidak ada impor React |
| II. Test-Dulu untuk Aturan | LULUS | Setiap modul di `src/game/` punya file test berdampingan; kasus negatif wajib ada di `win.test.ts` |
| III. State Satu Arah | LULUS | `useReducer` dengan aksi bertipe; UI tidak menulis state langsung |
| IV. Rahasia Tangan Pemain | LULUS | State ronde menyimpan `hands` per pemain; selector hanya mengembalikan tangan pemain aktif |
| V. Sederhana Dulu | LULUS | Nol dependensi baru di luar Vite, React, Vitest; tanpa state library |
| Mobile-first (Batasan Teknis) | LULUS | Tata letak flex dengan `clamp()`; uji di enam kombinasi orientasi dan lebar |
| Bisa dimainkan pemain baru (Batasan Teknis) | LULUS | Panduan tiga langkah, label teks pada semua aksi, bantuan kontekstual |

Tidak ada pelanggaran, jadi Complexity Tracking tidak diisi.

## Project Structure

### Documentation (this feature)

```text
specs/001-mahjong-hk-mvp/
├── plan.md              # file ini
├── research.md          # keputusan teknis dan alasannya
├── data-model.md        # entitas dan transisi state
├── quickstart.md        # cara memvalidasi hasil
├── contracts/
│   └── actions.md       # kontrak aksi antara UI dan logika
├── checklists/
│   └── requirements.md
└── tasks.md             # dibuat oleh /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── game/                # fungsi murni, tanpa React
│   ├── tiles.ts         # jenis tile, indeks, deck, kocok, hitung
│   ├── win.ts           # deteksi menang tiga bentuk
│   ├── state.ts         # bentuk state ronde, createRound, applyAction
│   └── bots.ts          # pemilihan tile buangan untuk tiga bot
├── ui/                  # React, hanya baca state dan kirim aksi
│   ├── App.tsx
│   ├── Papan.tsx        # meja, dinding, tile buangan, penanda giliran
│   ├── TanganPemain.tsx
│   ├── BarAksi.tsx      # tombol Buang, Menang, Bantuan
│   ├── Panduan.tsx      # layar pembuka tiga langkah
│   └── Tile.tsx         # render satu tile dari aset SVG
├── assets/tiles/        # aset tile open-source + CREDITS
└── main.tsx
```

**Structure Decision**: Satu paket, dua lapisan tegas. `src/game/` tidak boleh mengimpor
`src/ui/` maupun React, dan batas ini diperiksa oleh test yang membaca impor modul game.
`docs/ASSETS.md` mencatat lisensi aset tile sebelum aset dipakai.

## Complexity Tracking

Tidak ada pelanggaran konstitusi, jadi bagian ini sengaja dikosongkan.
