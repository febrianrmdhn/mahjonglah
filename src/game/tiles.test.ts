import { describe, expect, it } from "vitest";
import {
  countTiles,
  createDeck,
  indexToTile,
  JUMLAH_JENIS,
  nameOf,
  shuffle,
  tileIndex,
} from "./tiles";

describe("deck", () => {
  it("berisi 136 tile", () => {
    expect(createDeck()).toHaveLength(136);
  });

  it("punya 34 jenis dan tiap jenis tepat 4 lembar", () => {
    const counts = countTiles(createDeck());
    expect(counts).toHaveLength(JUMLAH_JENIS);
    expect(JUMLAH_JENIS).toBe(34);
    expect(counts.every((n) => n === 4)).toBe(true);
  });

  it("indeks bolak-balik konsisten", () => {
    for (let i = 0; i < JUMLAH_JENIS; i += 1) {
      expect(tileIndex(indexToTile(i))).toBe(i);
    }
  });

  it("menolak indeks di luar rentang", () => {
    expect(() => indexToTile(-1)).toThrow();
    expect(() => indexToTile(34)).toThrow();
  });

  it("tidak memakai objek tile bersama antar deck", () => {
    const a = createDeck();
    const b = createDeck();
    a[0].rank = 9;
    expect(b[0].rank).toBe(1);
  });
});

describe("shuffle", () => {
  it("mempertahankan isi deck", () => {
    const deck = createDeck();
    const hasil = shuffle(deck, () => 0.42);
    expect(hasil).toHaveLength(136);
    expect(countTiles(hasil)).toEqual(countTiles(deck));
  });

  it("tidak mengubah deck masukan", () => {
    const deck = createDeck();
    const salinan = [...deck];
    shuffle(deck, () => 0.7);
    expect(deck).toEqual(salinan);
  });

  it("deterministik untuk rng yang sama", () => {
    const a = shuffle(createDeck(), () => 0.13);
    const b = shuffle(createDeck(), () => 0.13);
    expect(a).toEqual(b);
  });
});

describe("nameOf", () => {
  it("memberi nama yang bisa dibaca pemain baru", () => {
    expect(nameOf({ suit: "man", rank: 5 })).toBe("5 Man");
    expect(nameOf({ suit: "wind", rank: 1 })).toBe("Angin East");
    expect(nameOf({ suit: "dragon", rank: 3 })).toBe("Naga White");
  });
});
