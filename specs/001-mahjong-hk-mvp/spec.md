# Feature Specification: Mahjong Hong Kong MVP lawan bot

**Feature Branch**: `001-mahjong-hk-mvp`

**Created**: 2026-12-09

**Status**: Draft

**Input**: User description: "Game mahjong Hong Kong berbasis web, satu pemain melawan tiga bot, playable di browser HP (portrait dan landscape), dan cukup jelas untuk pemain yang belum pernah main mahjong."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Menyelesaikan satu ronde melawan tiga bot (Priority: P1)

Seorang pemain membuka halaman, mendapat 13 tile, menarik satu tile per giliran, membuang
satu tile, dan bermain sampai ronde selesai entah karena dia menang, bot menang, atau tile
di dinding habis.

**Why this priority**: Ini inti produk. Tanpa ronde yang bisa diselesaikan, tidak ada yang
bisa dinilai, dan semua kebutuhan lain menggantung di atasnya.

**Independent Test**: Jalankan satu ronde dari awal sampai akhir tanpa interaksi tambahan
selain menarik dan membuang. Ronde dinyatakan berhasil bila berakhir dengan salah satu dari
tiga kondisi akhir dan tidak ada langkah ilegal yang diterima.

**Acceptance Scenarios**:

1. **Given** ronde baru dimulai, **When** pemain menarik tile lalu membuang satu, **Then**
   giliran berpindah ke bot berikutnya dan jumlah tile pemain kembali 13.
2. **Given** pemain memegang tangan yang memenuhi syarat menang setelah menarik tile,
   **When** pemain menekan aksi menang, **Then** ronde berakhir dan hasil menang ditampilkan.
3. **Given** dinding tile habis dan belum ada pemenang, **When** tile terakhir diambil,
   **Then** ronde berakhir sebagai seri dan hasilnya ditampilkan.

---

### User Story 2 - Pemain baru paham tanpa dibantu orang lain (Priority: P2)

Seseorang yang belum pernah memegang tile mahjong membuka permainan dan bisa menyelesaikan
satu ronde hanya dengan petunjuk di dalam aplikasi.

**Why this priority**: Pemain baru adalah pengguna utama yang menentukan desain. Kalau mereka
berhenti di 30 detik pertama, produk ini gagal walau logikanya benar.

**Independent Test**: Beri tiga orang yang belum pernah main mahjong akses ke aplikasi tanpa
penjelasan, lalu hitung berapa yang menyelesaikan satu ronde.

**Acceptance Scenarios**:

1. **Given** pemain membuka aplikasi untuk pertama kali, **When** halaman termuat, **Then**
   muncul panduan maksimal tiga langkah yang bisa dilewati dan tidak muncul lagi di kunjungan
   berikutnya.
2. **Given** pemain sedang menunggu giliran atau giliran sedang aktif, **When** pemain menekan
   tombol bantuan, **Then** muncul penjelasan singkat aksi yang sedang tersedia.
3. **Given** tile muncul di tangan pemain, **When** pemain menyentuh tile, **Then** muncul nama
   tile tersebut dalam bahasa yang bisa dipahami pemula.

---

### User Story 3 - Nyaman dimainkan di HP (Priority: P3)

Pemain memainkan ronde penuh di browser HP, baik landscape maupun portrait, tanpa ada tile
atau tombol yang terpotong dan tanpa perlu zoom.

**Why this priority**: Sebagian besar percobaan pertama akan terjadi di HP. Kalau tata letak
rusak di layar kecil, dua cerita sebelumnya tidak akan pernah tercapai.

**Independent Test**: Mainkan satu ronde penuh di dua orientasi pada lebar layar 360, 390, dan
414 piksel, lalu periksa tidak ada elemen terpotong dan tidak ada scroll horizontal.

**Acceptance Scenarios**:

1. **Given** pemain membuka aplikasi di HP portrait, **When** ronde berjalan, **Then** seluruh
   tile tangan, tombol aksi, dan penanda giliran terlihat utuh.
2. **Given** pemain memutar HP ke landscape di tengah ronde, **When** layar menyesuaikan,
   **Then** ronde berlanjut tanpa kehilangan state dan tanpa elemen terpotong.
3. **Given** pemain menyentuh tile atau tombol mana pun, **When** sentuhan terjadi, **Then**
   area sentuh cukup besar untuk jari dan tidak butuh ketelitian tinggi.

---

### Edge Cases

- Pemain menekan buang dua kali cepat pada giliran yang sama: hanya satu pembuangan yang
  diterima, yang kedua ditolak tanpa mengubah state.
- Pemain menekan aksi menang padahal tangannya tidak memenuhi syarat: aksi ditolak dan muncul
  pesan singkat, ronde tetap berjalan.
- Dinding habis tepat setelah pemain menarik tile terakhir: ronde dinyatakan seri, bukan
  dipaksa lanjut.
- Bot tidak punya tile sah untuk dibuang: ini tidak boleh terjadi; kalau terjadi, ronde
  dihentikan dengan pesan kesalahan yang terbaca pemain.
- Halaman dimuat ulang di tengah ronde: ronde dimulai dari awal (tidak ada penyimpanan).
- Layar sangat kecil (di bawah 360 piksel): aplikasi menampilkan pesan bahwa layar terlalu
  kecil, bukan menampilkan papan yang berantakan.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sistem MUST menyediakan set tile lengkap 136 lembar: 34 jenis, masing-masing
  empat lembar, tanpa bunga dan musim.
- **FR-002**: Sistem MUST membagikan tepat 13 tile ke masing-masing dari empat pemain di awal
  ronde, dan sisa tile menjadi dinding.
- **FR-003**: Sistem MUST menjalankan urutan giliran tetap searah jarum jam dengan pemain
  pertama sebagai East.
- **FR-004**: Pada setiap giliran, pemain aktif MUST menarik tepat satu tile dari dinding.
- **FR-005**: Pemain aktif MUST membuang tepat satu tile dari tangannya sebelum giliran
  berakhir.
- **FR-006**: Sistem MUST menolak pembuangan tile yang tidak ada di tangan pemain.
- **FR-007**: Sistem MUST mendeteksi tangan menang untuk tiga bentuk: empat set ditambah satu
  pasang, tujuh pasang, dan tiga belas yatim.
- **FR-008**: Sistem MUST menolak deklarasi menang bila tangan tidak memenuhi syarat, tanpa
  mengubah state ronde.
- **FR-009**: Sistem MUST mengakhiri ronde pada tiga kondisi: pemain menang, bot menang, atau
  dinding habis.
- **FR-010**: Tiga bot MUST menjalankan giliran secara otomatis tanpa langkah ilegal dan
  tanpa menunggu masukan pemain.
- **FR-011**: Antarmuka MUST menampilkan tangan pemain menghadap atas, tangan lawan tertutup,
  beserta jumlah tile masing-masing lawan.
- **FR-012**: Antarmuka MUST menampilkan tile terakhir yang dibuang dan menandai pemain yang
  sedang mendapat giliran.
- **FR-013**: Setiap aksi yang tersedia MUST punya label teks berbahasa Indonesia, bukan ikon
  tanpa keterangan.
- **FR-014**: Sistem MUST menampilkan panduan awal maksimal tiga langkah pada kunjungan
  pertama, dapat dilewati, dan tidak diulang pada kunjungan berikutnya.
- **FR-015**: Sistem MUST menyediakan bantuan kontekstual yang menjelaskan aksi yang sedang
  tersedia saat itu.
- **FR-016**: Tata letak MUST tetap terpakai di portrait maupun landscape pada lebar layar 360
  sampai 414 piksel, tanpa scroll horizontal dan tanpa zoom.
- **FR-017**: Setiap tile dan tombol aksi MUST punya area sentuh minimal 44x44 piksel.
- **FR-018**: Setelah ronde berakhir, sistem MUST menampilkan hasil dan menawarkan memulai
  ronde baru.
- **FR-019**: Pemain MUST NOT dapat melihat tile milik lawan melalui tampilan aplikasi.

### Key Entities

- **Tile**: Satu lembar kartu permainan; punya jenis (suit angka, angin, atau naga) dan nilai.
- **Tangan (Hand)**: Kumpulan tile milik satu pemain; 13 tile saat menunggu, 14 tile setelah
  menarik sebelum membuang.
- **Dinding (Wall)**: Tile yang belum dibagikan; jumlahnya menyusut setiap giliran.
- **Pemain**: Empat peserta ronde; satu manusia dan tiga bot, dengan urutan giliran tetap.
- **Giliran (Turn)**: Satu siklus tarik lalu buang oleh satu pemain.
- **Ronde (Round)**: Satu permainan penuh dari pembagian tile sampai kondisi akhir tercapai.
- **Aksi (Action)**: Perintah pemain atau bot yang mengubah state, misalnya menarik,
  membuang, atau mendeklarasikan menang.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Tiga dari tiga penguji yang belum pernah memainkan mahjong dapat menyelesaikan
  satu ronde tanpa bantuan orang lain, hanya dengan petunjuk di dalam aplikasi.
- **SC-002**: Satu ronde dapat diselesaikan dalam waktu di bawah 10 menit oleh pemain baru
  pada percobaan kedua.
- **SC-003**: Nol langkah ilegal diterima dalam 50 ronde simulasi, termasuk pembuangan tile
  yang tidak dipegang dan deklarasi menang yang tidak sah.
- **SC-004**: Nol elemen terpotong dan nol scroll horizontal pada enam kombinasi uji (tiga
  lebar layar dikali dua orientasi).
- **SC-005**: Deteksi menang menghasilkan nol kesalahan pada seluruh kasus uji positif dan
  negatif, termasuk kasus batas seperti seri yang melintasi batas suit dan tangan dengan
  empat tile sejenis.

## Assumptions

- Satu manusia melawan tiga bot; tidak ada multiplayer manusia di versi ini.
- Tidak ada akun, tidak ada penyimpanan progres, dan memuat ulang halaman mengulang ronde.
- Menang dari buangan lawan (ron) belum termasuk; hanya menang dari tarikan sendiri.
- Set tile standar 136 lembar tanpa bunga dan musim.
- Bahasa antarmuka adalah bahasa Indonesia.
- Pemain diasumsikan punya koneksi internet biasa dan browser HP modern.
- Tidak ada suara dan tidak ada animasi yang memengaruhi giliran.
