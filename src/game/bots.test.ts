import { describe, expect, it } from "vitest";
import { langkahBot, pilihBuang, skorTile } from "./bots";
import { createRound, applyAction, RoundState } from "./state";
import { Tile } from "./tiles";

function rngUrut(): () => number {
  let i = 0;
  return () => {
    i = (i + 11) % 89;
    return i / 89;
  };
}

const t = (suit: Tile["suit"], rank: number): Tile => ({ suit, rank });

describe("skorTile", () => {
  it("menilai kembar lebih berharga dari tile terisolasi", () => {
    const hand = [t("man", 1), t("man", 1), t("man", 5), t("sou", 9)];
    expect(skorTile(hand, 0)).toBeGreaterThan(skorTile(hand, 3));
  });

  it("menilai tetangga seri lebih berharga dari tetangga jauh", () => {
    const dekat = [t("pin", 3), t("pin", 4), t("sou", 9)];
    const jauh = [t("pin", 3), t("pin", 5), t("sou", 9)];
    expect(skorTile(dekat, 0)).toBeGreaterThan(skorTile(jauh, 0));
  });

  it("tile honor tanpa kembar bernilai nol", () => {
    const hand = [t("wind", 1), t("man", 1), t("man", 2)];
    expect(skorTile(hand, 0)).toBe(0);
  });
});

describe("pilihBuang", () => {
  it("membuang tile paling terisolasi lebih dulu", () => {
    const hand = [t("man", 1), t("man", 2), t("man", 3), t("pin", 5), t("pin", 5), t("sou", 9)];
    const idx = pilihBuang(hand, rngUrut());
    expect(idx).toBe(5);
  });

  it("selalu mengembalikan indeks yang sah", () => {
    const hand = createRound({ rng: rngUrut() }).players[0].hand;
    for (let i = 0; i < 30; i += 1) {
      const idx = pilihBuang(hand, rngUrut());
      expect(idx).toBeGreaterThanOrEqual(0);
      expect(idx).toBeLessThan(hand.length);
    }
  });

  it("deterministik untuk rng yang sama", () => {
    const hand = [t("man", 1), t("sou", 5), t("pin", 9)];
    expect(pilihBuang(hand, rngUrut())).toBe(pilihBuang(hand, rngUrut()));
  });

  it("menolak tangan kosong", () => {
    expect(() => pilihBuang([], rngUrut())).toThrow();
  });
});

describe("langkahBot", () => {
  it("menarik tile pada fase draw", () => {
    const s = createRound({ rng: rngUrut() });
    expect(langkahBot(s, "east", rngUrut())).toEqual({ type: "draw", seat: "east" });
  });

  it("membuang tile pada fase discard", () => {
    const s = applyAction(createRound({ rng: rngUrut() }), { type: "draw", seat: "east" }).state;
    const aksi = langkahBot(s, "east", rngUrut());
    expect(aksi.type).toBe("discard");
    if (aksi.type === "discard") {
      expect(aksi.tileIndex).toBeGreaterThanOrEqual(0);
      expect(aksi.tileIndex).toBeLessThan(14);
    }
  });

  it("mendeklarasikan menang bila tangan memenuhi syarat", () => {
    const dasar = createRound({ rng: rngUrut() });
    const menang: Tile[] = [
      t("man", 1), t("man", 2), t("man", 3),
      t("man", 4), t("man", 5), t("man", 6),
      t("man", 7), t("man", 8), t("man", 9),
      t("pin", 2), t("pin", 3), t("pin", 4),
      t("sou", 5), t("sou", 5),
    ];
    const s: RoundState = {
      ...dasar,
      phase: "discard",
      players: dasar.players.map((p, i) => (i === 0 ? { ...p, hand: menang } : p)),
    };
    expect(langkahBot(s, "east", rngUrut())).toEqual({ type: "declareWin", seat: "east" });
  });
});
