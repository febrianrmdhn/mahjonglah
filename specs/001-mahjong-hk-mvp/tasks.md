---

description: "Task list for Mahjong Hong Kong MVP (lawan bot)"
---

# Tasks: Mahjong Hong Kong MVP lawan bot

**Input**: Design documents from `specs/001-mahjong-hk-mvp/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/actions.md

**Tests**: Wajib. Konstitusi prinsip II menuntut test lebih dulu untuk setiap aturan.

**Organization**: Task dikelompokkan per user story supaya tiap cerita bisa dikerjakan dan
diuji sendiri.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: boleh jalan paralel (file berbeda, tanpa dependensi)
- **[Story]**: US1, US2, US3 sesuai spec.md
- Setiap task menyebut path file persis

## Path Conventions

Single project: `src/`, dengan `src/game/` untuk logika murni dan `src/ui/` untuk React.

---

## Phase 1: Setup

**Purpose**: Menyiapkan proyek kosong sampai bisa menjalankan test.

- [x] T001 Scaffold proyek Vite + React + TypeScript di `~/projects/mahjong/`, menghasilkan `package.json`, `vite.config.ts`, `tsconfig.json`
- [x] T002 [P] Tambahkan Vitest dan skrip `test`, `test:watch`, `lint` di `./package.json` (root repo)
- [x] T003 [P] Buat struktur folder `src/game/`, `src/ui/`, `src/assets/tiles/`
- [x] T004 [P] Verifikasi lisensi aset tile dari `FluffyStuff/riichi-mahjong-tiles` dan tulis hasilnya di `docs/ASSETS.md` sebelum aset disalin

---

## Phase 2: Foundational (Blocking)

**Purpose**: Aturan inti yang dipakai semua user story.

**⚠️ CRITICAL**: Tidak ada pekerjaan user story sebelum fase ini selesai.

- [x] T005 Implementasi tipe tile dan deck di `src/game/tiles.ts` (`data-model.md` Tile.suit, Tile.rank; 34 jenis × 4 = 136)
- [x] T006 [P] Test deck di `src/game/tiles.test.ts`: 136 tile, tiap jenis tepat 4, indeks bolak-balik konsisten, kocok tidak mengubah isi
- [x] T007 Implementasi deteksi menang di `src/game/win.ts` (4 set + pasang, tujuh pasang, tiga belas yatim)
- [x] T008 [P] Test menang di `src/game/win.test.ts`, termasuk kasus negatif: tanpa pasang, seri melintasi batas suit, lebih dari 4 tile sejenis
- [x] T009 Implementasi state ronde di `src/game/state.ts` (`data-model.md` Round.phase, Round.activeSeat, Round.result) sesuai `contracts/actions.md`
- [x] T010 [P] Test transisi di `src/game/state.test.ts`: draw hanya pada fase draw, discard hanya bila tile dipegang, declareWin hanya bila sah, konservasi 136 tile
- [x] T011 [P] Test penjaga lapisan di `src/game/layering.test.ts`: tidak ada file di `src/game/` yang mengimpor React, `src/ui/`, atau DOM (konstitusi prinsip I)

**Checkpoint**: Aturan inti hijau dan lapisan terkunci. User story boleh mulai.

---

## Phase 3: User Story 1 - Menyelesaikan satu ronde melawan tiga bot (P1) 🎯 MVP

**Goal**: Ronde bisa dimainkan dari awal sampai akhir dan berakhir pada salah satu dari tiga kondisi.

**Independent Test**: Mainkan satu ronde penuh hanya dengan menarik dan membuang; ronde berakhir
dengan pemain menang, bot menang, atau dinding habis.

### Implementation

- [x] T012 [US1] Implementasi bot di `src/game/bots.ts`: heuristik buang tile paling terisolasi, `rng` dioper sebagai parameter
- [x] T013 [P] [US1] Test bot di `src/game/bots.test.ts`: hanya membuang tile yang dipegang, hasil deterministik dengan `rng` tetap
- [x] T014 [US1] Rakit `useReducer` dan alur giliran di `src/ui/App.tsx`, memanggil `applyAction` dari `src/game/state.ts`
- [x] T015 [P] [US1] Komponen papan di `src/ui/Papan.tsx`: tampilkan `wall` tersisa, `lastDiscard`, dan `activeSeat` (`data-model.md` Round.wall, Round.lastDiscard, Round.activeSeat)
- [x] T016 [P] [US1] Komponen tile di `src/ui/Tile.tsx` merender aset dari `src/assets/tiles/`
- [x] T017 [P] [US1] Komponen tangan di `src/ui/TanganPemain.tsx`: tangan pemain menghadap atas, tangan lawan tertutup dengan jumlah tile saja (FR-011, FR-019)
- [x] T018 [US1] Komponen aksi di `src/ui/BarAksi.tsx`: tombol Tarik, Buang, Menang, dengan penolakan aksi ditampilkan sebagai pesan dari `contracts/actions.md`
- [x] T019 [US1] Layar hasil ronde dan tombol ronde baru di `src/ui/HasilRonde.tsx` (FR-009, FR-018)
- [x] T020 [US1] Jalankan validasi V1 dan V2 dari `specs/001-mahjong-hk-mvp/quickstart.md`, catat hasil di `specs/001-mahjong-hk-mvp/validation.md`

**Checkpoint**: MVP bisa dimainkan dan diuji sendiri.

---

## Phase 4: User Story 2 - Pemain baru paham tanpa dibantu (P2)

**Goal**: Pemain yang belum pernah main mahjong bisa menyelesaikan satu ronde hanya dengan bantuan di aplikasi.

**Independent Test**: Tiga orang baru menyelesaikan satu ronde tanpa penjelasan dari luar.

### Implementation

- [ ] T021 [P] [US2] Layar panduan tiga langkah di `src/ui/Panduan.tsx`, bisa dilewati, ditandai selesai di penyimpanan lokal browser (FR-014)
- [ ] T022 [P] [US2] Tombol bantuan kontekstual "?" di `src/ui/Bantuan.tsx` yang menjelaskan aksi yang sedang tersedia (FR-015)
- [ ] T023 [US2] Label teks bahasa Indonesia untuk semua aksi dan nama tile, dipasang di `src/ui/BarAksi.tsx` dan `src/ui/Tile.tsx` (FR-013)
- [ ] T024 [US2] Petunjuk singkat saat tile pertama kali disentuh, memakai `nameOf` dari `src/game/tiles.ts`
- [ ] T025 [US2] Jalankan validasi V4 dari `specs/001-mahjong-hk-mvp/quickstart.md` ke tiga penguji, catat titik kebingungan di `specs/001-mahjong-hk-mvp/validation.md`

**Checkpoint**: Pemain baru bisa main sendiri, dan catatan kebingungan sudah ditindaklanjuti.

---

## Phase 5: User Story 3 - Nyaman di HP (P3)

**Goal**: Ronde penuh nyaman dimainkan di portrait maupun landscape tanpa elemen terpotong.

**Independent Test**: Satu ronde penuh di enam kombinasi lebar layar dan orientasi.

### Implementation

- [ ] T026 [US3] Tata letak responsif di `src/ui/Papan.tsx` dan `src/ui/TanganPemain.tsx`: flex, `clamp()` untuk ukuran tile, tanpa scroll horizontal (FR-016)
- [ ] T027 [P] [US3] Audit target sentuh minimal 44x44 piksel pada `src/ui/Tile.tsx` dan `src/ui/BarAksi.tsx` (FR-017)
- [ ] T028 [US3] Penanganan rotasi tanpa kehilangan state, diverifikasi di `src/ui/App.tsx`
- [ ] T029 [US3] Pesan layar terlalu kecil di bawah 360 piksel di `src/ui/LayarTerlaluKecil.tsx`, dipanggil dari `src/ui/App.tsx`
- [ ] T030 [US3] Jalankan validasi V5 dan V6 dari `specs/001-mahjong-hk-mvp/quickstart.md`, simpan enam tangkapan layar ke `specs/001-mahjong-hk-mvp/validation.md`

**Checkpoint**: Ketiga user story jalan bersamaan tanpa saling merusak.

---

## Phase 6: Polish

- [ ] T031 [P] Tulis `./README.md` di root repo: cara jalan, cara test, struktur folder
- [ ] T032 [P] Pastikan `docs/ASSETS.md` memuat atribusi dan lisensi aset yang akhirnya dipakai
- [ ] T033 Jalankan `npm test`, `npm run lint`, dan `npm run build` dari `./` sampai bersih
- [ ] T034 Jalankan seluruh skenario `specs/001-mahjong-hk-mvp/quickstart.md` sekali lagi sebagai verifikasi akhir

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: tanpa dependensi
- **Foundational (Phase 2)**: butuh Setup; memblokir semua user story
- **User Stories (Phase 3–5)**: butuh Foundational; US2 dan US3 boleh jalan paralel setelah US1 ada UI-nya
- **Polish (Phase 6)**: butuh semua story yang mau dikirim

### User Story Dependencies

- **US1 (P1)**: pondasi UI pertama, tidak bergantung story lain
- **US2 (P2)**: butuh komponen dari US1 untuk dipasangi panduan dan bantuan
- **US3 (P3)**: butuh US1; bisa jalan paralel dengan US2 karena menyentuh file berbeda

### Within Each User Story

- Test ditulis lebih dulu dan harus GAGAL sebelum implementasi
- Logika di `src/game/` sebelum komponen di `src/ui/`
- Komponen dasar sebelum integrasi
- Validasi manual di akhir tiap phase

### Parallel Opportunities

- T002, T003, T004 bisa paralel
- T006, T008, T011 bisa paralel setelah file sumbernya ada
- T015, T016, T017 bisa paralel setelah T014
- T021, T022 bisa paralel
- T027 bisa paralel dengan T026

---

## Implementation Strategy

### MVP First (US1 saja)

1. Phase 1 dan Phase 2 selesai
2. Phase 3 selesai
3. **BERHENTI dan VALIDASI** V1 dan V2
4. Baru lanjut ke US2

### Incremental Delivery

1. Setup + Foundational → aturan hijau
2. US1 → ronde bisa diselesaikan → demo
3. US2 → pemain baru bisa sendiri → demo
4. US3 → nyaman di HP → demo
5. Polish → siap dikirim

---

## Notes

- `[P]` berarti file berbeda dan tanpa dependensi
- Test wajib gagal dulu, sesuai konstitusi prinsip II
- Commit setelah tiap task atau kelompok logis
- Berhenti di checkpoint untuk validasi mandiri
