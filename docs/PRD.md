# PRD: Mahjong Hong Kong (MVP lawan bot)

Status: draft untuk direview
Pemilik: Febrian
Terakhir diperbarui: 2026-12-09

## 1. Masalah

Belum ada produk. Ide: game mahjong berbasis web yang bisa dimainkan tanpa install, dengan
lawan bot, memakai aturan Hong Kong.

## 2. Tujuan

Membuat satu ronde mahjong yang bisa diselesaikan di browser: pemain melawan tiga bot,
tile bisa diambil dan dibuang, dan tangan menang terdeteksi dengan benar.

Tujuan jangka panjang (bukan MVP): multiplayer manusia, skor lengkap, varian lain.

## 3. Pengguna

Orang yang penasaran sama mahjong dan mau coba langsung dari HP, termasuk yang belum pernah
memegang tile. Pemain berpengalaman juga harus betah, tapi pemain baru adalah pengguna utama
yang menentukan desain.

Konsekuensinya: permainan wajib bisa dimainkan tanpa pengetahuan awal. Istilah tile,
giliran, dan aksi dijelaskan di tempat, bukan diasumsikan.

## 4. Cakupan MVP

Termasuk:

- Deck 136 tile, kocok, bagi 13 tile ke empat pemain, satu tile ditarik per giliran.
- Aksi: tarik tile, buang tile, deklarasikan menang.
- Deteksi menang: 4 set plus 1 pasang, tujuh pasang, tiga belas yatim.
- Tiga bot sederhana yang tidak akan menginjak dirinya sendiri: buang tile acak atau
  buang tile yang paling tidak berguna.
- Kondisi akhir ronde: pemain menang, bot menang, atau dinding habis (draw).
- UI: tangan pemain terlihat, tangan bot tertutup, tile terakhir yang dibuang terlihat.
- Mobile-first: satu ronde bisa diselesaikan di browser HP, orientasi portrait, tanpa scroll
  horizontal dan tanpa zoom.

Tidak termasuk di MVP:

- Chi, pon, kan.
- Skor dan pembayaran (nilai fan).
- Multiplayer manusia, akun, leaderboard.
- Animasi, suara, tema.
- Aturan riichi, MCR, atau varian lain.

## 5. Alur permainan

1. Deck dikocok, tiap pemain dapat 13 tile, pemain berstatus East mulai.
2. Pemain menarik satu tile, lalu membuang satu.
3. Setelah membuang, sistem memeriksa apakah ada yang bisa menang (di MVP: hanya self-draw
   dan klaim dari buangan pemain).
4. Giliran berputar searah jarum jam ke bot berikutnya.
5. Ronde berakhir saat ada yang menang atau dinding habis.

## 6. Kebutuhan UX untuk pemain baru dan mobile

Aturan desain yang mengikat, bukan saran:

- **Dua orientasi.** Permainan harus enak dipakai di portrait maupun landscape. Tidak boleh
  ada scroll horizontal yang bikin tile atau tombol terpotong; layout menyesuaikan orientasi,
  bukan memaksa satu orientasi.
- **Jari, bukan kursor.** Setiap tile dan tombol aksi punya area sentuh minimal 44x44 piksel.
  Tidak ada satu pun interaksi yang bergantung pada hover.
- **Giliran selalu jelas.** Pemain harus bisa tahu siapa yang sedang jalan dan apa yang
  diharapkan darinya tanpa menebak: penanda giliran, instruksi satu baris di bawah papan.
- **Aksi diberi label.** Tombol memakai kata kerja berbahasa Indonesia (Buang, Tarik, Menang),
  bukan ikon tanpa teks.
- **Tile dijelaskan di tempat.** Saat tile pertama kali muncul, ada keterangan singkat nama
  tile dan nilainya; bisa dimatikan setelah pemain paham.
- **Bantuan kontekstual.** Tombol "?" membuka penjelasan singkat aksi yang sedang tersedia,
  bukan manual panjang.
- **Pemain baru dibimbing satu ronde.** Layar pembuka maksimal tiga langkah: tujuan permainan,
  apa yang harus dilakukan tiap giliran, dan cara menang. Bisa dilewati.
- **Umpan balik instan.** Setelah tile dibuang, tile itu terlihat jelas di meja dan giliran
  berpindah dengan penanda yang tidak bisa salah dibaca.

## 7. Keputusan aturan yang disepakati

- Menang dari buangan lawan (ron) **tidak masuk MVP**. Iterasi pertama hanya self-draw.
  Ron masuk setelah ronde dasar berjalan end-to-end.
- Tujuh pasang dan tiga belas yatim **masuk MVP**, karena deteksinya murah dan sudah ada
  testnya.
- Tile memakai **set grafis open-source**, bukan digambar sendiri. Lisensinya wajib dicatat
  di `docs/ASSETS.md` sebelum dipakai.

## 8. Kriteria sukses

- Satu ronde penuh bisa diselesaikan di browser tanpa error di console.
- Satu ronde penuh bisa diselesaikan di layar HP, baik portrait maupun landscape, tanpa ada
  tile atau tombol yang terpotong dan tanpa zoom.
- Pemain yang belum pernah main mahjong bisa menyelesaikan satu ronde tanpa dibantu orang
  lain, hanya dengan bantuan di dalam aplikasi. Diuji ke minimal tiga orang.
- Fungsi deteksi menang lulus test untuk kasus standar, tujuh pasang, dan tiga belas yatim,
  termasuk kasus negatif.
- Bot tidak pernah menghasilkan langkah ilegal (buang tile yang tidak dipegang).
- Waktu muat awal di bawah 2 detik pada koneksi biasa.

## 9. Risiko

- **Aturan menang salah** membuat semua di atasnya tidak berguna. Mitigasi: logika ditest
  lebih dulu, sebelum UI.
- **State tercampur di komponen React** membuat multiplayer nanti mustahil tanpa tulis ulang.
  Mitigasi: logika permainan sebagai fungsi murni, UI hanya membaca dan mengirim aksi.
- **Mesin pengembangan hanya 1 GB RAM.** Mitigasi: dev server ringan, build di platform lain.

## 10. Terbuka

- Cara menampilkan tile: SVG bikinan sendiri atau set open-source.
- Apakah perlu undo atau replay di MVP (usulan: tidak).
