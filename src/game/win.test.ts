import { describe, expect, it } from "vitest";
import type { Suit, Tile } from "./tiles";
import {
  adalahMenang,
  adalahTigaBelasYatim,
  adalahTujuhPasang,
  punyaHarapan,
} from "./win";

/** Notasi "123m 456p 22s 111z" -> Tile[]; z1-4 angin, z5-7 naga. */
function tangan(notasi: string): Tile[] {
  const peta: Record<string, Suit> = { m: "man", p: "pin", s: "sou" };
  const tiles: Tile[] = [];
  for (const grup of notasi.split(/\s+/).filter(Boolean)) {
    const suitChar = grup.at(-1)!;
    const angka = grup.slice(0, -1).split("").map(Number);
    for (const n of angka) {
      if (suitChar === "z") {
        tiles.push({ suit: n <= 4 ? "wind" : "dragon", rank: n <= 4 ? n : n - 4 });
      } else {
        const suit = peta[suitChar];
        if (!suit) throw new Error(`notasi tidak dikenal: ${suitChar}`);
        tiles.push({ suit, rank: n });
      }
    }
  }
  return tiles;
}

describe("tangan menang standar", () => {
  it("empat seri dan satu pasang", () => {
    expect(adalahMenang(tangan("123m 456m 789m 123p 55s"))).toBe(true);
  });

  it("campuran seri dan triplet", () => {
    expect(adalahMenang(tangan("111m 234m 567p 999s 22z"))).toBe(true);
  });

  it("triplet semua honor", () => {
    expect(adalahMenang(tangan("111z 222z 333z 444z 11z"))).toBe(true);
  });

  it("pasang dari honor", () => {
    expect(adalahMenang(tangan("123m 456m 789m 111p 77z"))).toBe(true);
  });

  it("seri di ujung atas suit", () => {
    expect(adalahMenang(tangan("789m 789m 789m 789m 11p"))).toBe(true);
  });
});

describe("bukan tangan menang", () => {
  it("tanpa pasang", () => {
    expect(adalahMenang(tangan("123m 456m 789m 123p 456s"))).toBe(false);
  });

  it("hanya 13 tile", () => {
    expect(adalahMenang(tangan("123m 456m 789m 123p 5s"))).toBe(false);
  });

  it("susunan tidak berkelompok", () => {
    expect(adalahMenang(tangan("129m 456m 789m 123p 55s"))).toBe(false);
  });

  it("seri tidak boleh melintasi batas suit", () => {
    expect(adalahMenang(tangan("89m 1p 234m 567m 888p 22z"))).toBe(false);
  });

  it("empat tile sejenis tanpa pasangan lain", () => {
    expect(adalahMenang(tangan("1111m 234m 567m 234p 56p"))).toBe(false);
  });
});

describe("varian khusus", () => {
  it("tujuh pasang", () => {
    expect(adalahTujuhPasang(tangan("11m 22m 33p 44p 55s 66s 77z"))).toBe(true);
    expect(adalahMenang(tangan("11m 22m 33p 44p 55s 66s 77z"))).toBe(true);
  });

  it("tujuh pasang gugur bila ada triplet", () => {
    expect(adalahTujuhPasang(tangan("111m 22m 33p 44p 55s 66s 7s"))).toBe(false);
  });

  it("tiga belas yatim", () => {
    const yatim = tangan("19m 19p 19s 1234z 567z 1z");
    expect(adalahTigaBelasYatim(yatim)).toBe(true);
    expect(adalahMenang(yatim)).toBe(true);
  });

  it("tiga belas yatim gugur bila ada tile tengah", () => {
    expect(adalahTigaBelasYatim(tangan("19m 19p 19s 1234z 5m 567z"))).toBe(false);
  });
});

describe("harapan menang dari 13 tile", () => {
  it("menunggu pasangan terakhir", () => {
    expect(punyaHarapan(tangan("123m 456m 789m 123p 5s"))).toBe(true);
  });

  it("tidak menunggu apa pun", () => {
    expect(punyaHarapan(tangan("159m 159p 159s 12z 3z 4z"))).toBe(false);
  });
});
