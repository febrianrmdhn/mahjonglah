# Contract: Aksi antara UI dan Logika Permainan

Kontrak ini adalah satu-satunya jalur UI untuk mengubah permainan. Apa pun yang tidak
tercantum di sini tidak boleh mengubah state ronde.

## Signature

```text
createRound(options) -> RoundState
applyAction(state, action) -> { state: RoundState, rejected?: Rejection }
```

- `applyAction` MUST berupa fungsi murni: tidak mengubah `state` yang diterima.
- `createRound` MUST menerima `rng` sebagai parameter (default `Math.random` hanya di lapisan
  pemanggil, bukan di dalam aturan).
- Bila aksi tidak sah, fungsi MUST mengembalikan state yang identik dan objek `rejected`.

## Action

| `type` | Field | Kapan sah | Efek |
|---|---|---|---|
| `draw` | `seat` | `phase=draw` dan `seat=activeSeat` dan `wall` tidak kosong | Satu tile pindah dari `wall` ke tangan pemain; `phase=discard` |
| `discard` | `seat`, `tile`, `tileIndex` | `phase=discard`, `seat=activeSeat`, tile ada di tangan | Tile keluar dari tangan, masuk `discards`; `lastDiscard` diperbarui; giliran pindah; `phase=draw` |
| `declareWin` | `seat` | `phase=discard`, `seat=activeSeat`, tangan memenuhi syarat menang | `phase=finished`, `result={winner: seat}` |
| `startRound` | — | `phase=finished` | State baru dari `createRound` |

Catatan: `tileIndex` disertakan karena satu pemain bisa memegang dua tile identik; tanpa itu
UI tidak bisa menunjuk tile mana yang dimaksud.

## Rejection

```text
{ code: "WRONG_PHASE" | "WRONG_SEAT" | "TILE_NOT_IN_HAND" | "NOT_A_WINNING_HAND" | "EMPTY_WALL", message: string }
```

`message` MUST berupa kalimat bahasa Indonesia yang bisa dibaca pemain baru, misalnya
"Tile itu tidak ada di tanganmu."

## Jaminan yang harus dijaga test

1. `applyAction` tidak pernah memutasi `state` masukan.
2. Aksi tidak sah tidak mengubah state sama sekali.
3. Jumlah tile tangan + dinding + semua buangan selalu 136.
4. Tangan pemain lain tidak pernah muncul di nilai kembalian selector yang dipakai UI.
5. Urutan giliran selalu `east → south → west → north → east`.

## Selector untuk UI

| Selector | Mengembalikan |
|---|---|
| `tanganPemainAktif(state)` | daftar tile milik pemain manusia saja |
| `jumlahTertutupLawan(state)` | jumlah tile tiap lawan, tanpa jenis tile |
| `ringkasanGiliran(state)` | siapa aktif, fase sekarang, aksi apa yang tersedia |
| `hasilRonde(state)` | kosong, `{winner}`, atau `draw` |
