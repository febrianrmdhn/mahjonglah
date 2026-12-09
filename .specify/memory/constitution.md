<!--
Sync Impact Report
- Version change: 1.1.0 → 1.1.1 (PATCH: klausul orientasi diperjelas, portrait tidak diwajibkan)
- Prinsip yang diisi: I. Logika Murni, II. Test-Dulu untuk Aturan,
  III. State Satu Arah, IV. Rahasia Tangan Pemain, V. Sederhana Dulu
- Section ditambahkan: Batasan Teknis mendapat klausul mobile-first dan aksesibilitas sentuh
- Section dihapus: tidak ada
- TODO: tidak ada; semua placeholder terisi
- Ratifikasi pertama kali: 2026-12-09 | Amandemen: 2026-12-09
-->

# Mahjong Hong Kong Constitution

## Core Principles

### I. Logika Murni

Seluruh aturan permainan (deck, pembagian tile, giliran, deteksi menang, kondisi akhir
ronde) MUST tinggal di `src/game/` sebagai fungsi murni: masukan sama menghasilkan keluaran
sama, tanpa efek samping, tanpa akses waktu, acak global, DOM, atau React.

`src/game/` MUST NOT mengimpor apa pun dari `src/ui/`, dari React, atau dari browser API.
Pengacakan MUST diterima sebagai parameter (fungsi `rng`), bukan memanggil `Math.random`
langsung di dalam logika aturan.

Rationale: multiplayer manusia adalah tujuan akhir, dan state permainan harus bisa dipindah
ke server tanpa menulis ulang aturannya. Aturan yang tercampur UI tidak bisa dipindah.

### II. Test-Dulu untuk Aturan

Setiap aturan baru atau perubahan aturan MUST disertai test di file `*.test.ts` yang gagal
lebih dulu, lalu menjadi hijau setelah implementasi. `npm test` MUST hijau sebelum commit.

Test MUST mencakup kasus negatif, bukan hanya kasus yang diharapkan menang. Fungsi deteksi
menang tanpa kasus negatif dianggap belum selesai.

Rationale: pada permainan beraturan, satu kesalahan deteksi membuat semua lapisan di atasnya
salah tanpa terlihat. Test adalah satu-satunya cara mendeteksinya lebih awal.

### III. State Satu Arah

UI MUST membaca state permainan dan mengirim aksi; UI MUST NOT mengubah state permainan
secara langsung. Data permainan MUST NOT disimpan di state komponen React (`useState`) di
luar salinan tampilan.

Setiap aksi pemain MUST berupa objek yang bisa dicatat dan diputar ulang (misalnya
`{ type: "discard", tile }`), dan transisi state MUST dihitung oleh fungsi murni dari
prinsip I.

Rationale: aksi yang bisa dicatat memungkinkan replay, undo, dan validasi di server nanti
tanpa mengubah UI.

### IV. Rahasia Tangan Pemain

Tangan pemain selain pemain aktif MUST NOT dikirim ke klien sebagai data yang bisa dibaca.
Saat MVP masih memakai bot, struktur state MUST sudah memisahkan `hand` per pemain sehingga
penyembunyian bisa ditegakkan tanpa refactor.

Rationale: jika tangan lawan ada di state klien, pemain bisa melihatnya lewat devtools dan
permainan tidak bisa dipakai untuk multiplayer.

### V. Sederhana Dulu

Implementasi MUST memakai solusi paling pendek yang memenuhi kebutuhan saat ini. Abstraksi,
lapisan, dan dependensi baru MUST punya alasan yang bisa disebutkan dalam satu kalimat.

Dependensi baru MUST NOT ditambahkan untuk hal yang bisa diselesaikan dengan fitur bawaan
bahasa atau pustaka yang sudah ada. Setiap penambahan dependensi MUST disebutkan di catatan
perubahan.

Rationale: proyek ini dikerjakan sambil bekerja penuh, dan setiap lapisan tambahan adalah
utang yang harus dibayar nanti.

## Batasan Teknis

- Stack: Vite, React, TypeScript. Test: Vitest. Bahasa domain Indonesia untuk nama fungsi
  aturan, Inggris untuk istilah teknis umum.
- Tile memakai set grafis open-source; lisensi set MUST dicatat di `docs/ASSETS.md` sebelum
  dipakai.
- Lingkungan pengembangan punya 1 GB RAM. Dev server MUST ringan; build produksi MAY
  dijalankan di platform hosting, bukan di mesin pengembangan.
- **Mobile-first dan wajib.** Target utama adalah browser HP, portrait maupun landscape.
  Setiap fitur MUST tetap terpakai di kedua orientasi tanpa tile atau tombol terpotong dan
  tanpa zoom. Area sentuh MUST minimal 44x44 piksel, dan MUST NOT ada interaksi yang hanya
  bisa dilakukan lewat hover.
- **Bisa dimainkan pemain baru.** Setiap aksi yang tersedia MUST punya label teks berbahasa
  Indonesia, dan keraguan pemain baru MUST diselesaikan di dalam aplikasi, bukan lewat
  dokumentasi luar.
- Tidak ada backend di MVP. Struktur kode MUST siap menerima backend tanpa memindahkan logika
  aturan.

## Alur Kerja Pengembangan

Perubahan dikerjakan mengikuti urutan Spec Kit: constitution, specify, plan, tasks,
implement. Tidak ada kode fitur yang ditulis sebelum spec dan plan disetujui.

`docs/PRD.md` adalah sumber kebenaran kebutuhan produk. Spec di `specs/` MUST konsisten
dengan PRD; bila berbeda, PRD yang diperbarui lebih dulu.

Setiap perubahan perilaku MUST punya test yang menyertainya dalam commit yang sama.

## Governance

Konstitusi ini mengesampingkan kebiasaan dan preferensi lain saat terjadi konflik.

Amandemen MUST ditulis lewat `/speckit-constitution`, disertai alasan perubahan, dan
menyertakan pembaruan versi. Penghapusan atau redefinisi prinsip MUST menaikkan versi MAJOR;
penambahan prinsip atau perluasan panduan menaikkan MINOR; perbaikan kata menaikkan PATCH.

Setiap review perubahan MUST memeriksa kepatuhan pada kelima prinsip. Kompleksitas yang tidak
bisa dijelaskan dalam satu kalimat MUST ditolak atau disederhanakan.

**Version**: 1.1.1 | **Ratified**: 2026-12-09 | **Last Amended**: 2026-12-09
