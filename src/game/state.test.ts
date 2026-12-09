import { describe, expect, it } from "vitest";
import type { RoundState } from "./state";
import {
  applyAction,
  createRound,
  hasilRonde,
  jumlahTertutupLawan,
  pemainManusia,
  ringkasanGiliran,
  seatBerikut,
  tanganPemainAktif,
  totalTile,
} from "./state";

/** rng deterministik sederhana untuk test. */
function rngUrut(): () => number {
  let i = 0;
  return () => {
    i = (i + 7) % 97;
    return i / 97;
  };
}

function ronde(): RoundState {
  return createRound({ rng: rngUrut() });
}

describe("createRound", () => {
  it("membagikan 13 tile ke empat pemain dan sisanya jadi dinding", () => {
    const s = ronde();
    expect(s.players).toHaveLength(4);
    for (const p of s.players) expect(p.hand).toHaveLength(13);
    expect(s.wall).toHaveLength(136 - 4 * 13);
    expect(s.phase).toBe("draw");
    expect(s.activeSeat).toBe("east");
    expect(totalTile(s)).toBe(136);
  });

  it("hanya satu pemain manusia", () => {
    const s = ronde();
    expect(s.players.filter((p) => p.kind === "human")).toHaveLength(1);
    expect(pemainManusia(s)?.seat).toBe("east");
  });

  it("tidak memakai rng global", () => {
    const a = createRound({ rng: rngUrut() });
    const b = createRound({ rng: rngUrut() });
    expect(a.wall).toEqual(b.wall);
  });
});

describe("urutan giliran", () => {
  it("berputar east ke south ke west ke north lalu kembali", () => {
    expect(seatBerikut("east")).toBe("south");
    expect(seatBerikut("south")).toBe("west");
    expect(seatBerikut("west")).toBe("north");
    expect(seatBerikut("north")).toBe("east");
  });
});

describe("aksi draw", () => {
  it("menambah satu tile dan mengubah fase", () => {
    const s = ronde();
    const { state, rejected } = applyAction(s, { type: "draw", seat: "east" });
    expect(rejected).toBeUndefined();
    expect(state.players[0].hand).toHaveLength(14);
    expect(state.phase).toBe("discard");
    expect(totalTile(state)).toBe(136);
  });

  it("menolak pemain yang bukan gilirannya", () => {
    const s = ronde();
    const { state, rejected } = applyAction(s, { type: "draw", seat: "south" });
    expect(rejected?.code).toBe("WRONG_SEAT");
    expect(state).toBe(s);
  });

  it("menolak tarik dua kali", () => {
    const s = ronde();
    const sekali = applyAction(s, { type: "draw", seat: "east" }).state;
    const { rejected } = applyAction(sekali, { type: "draw", seat: "east" });
    expect(rejected?.code).toBe("WRONG_PHASE");
  });
});

describe("aksi discard", () => {
  it("membuang tile, mencatat, dan memindahkan giliran", () => {
    const s = applyAction(ronde(), { type: "draw", seat: "east" }).state;
    const { state, rejected } = applyAction(s, { type: "discard", seat: "east", tileIndex: 0 });
    expect(rejected).toBeUndefined();
    expect(state.players[0].hand).toHaveLength(13);
    expect(state.players[0].discards).toHaveLength(1);
    expect(state.lastDiscard?.seat).toBe("east");
    expect(state.activeSeat).toBe("south");
    expect(state.phase).toBe("draw");
    expect(totalTile(state)).toBe(136);
  });

  it("menolak indeks di luar tangan", () => {
    const s = applyAction(ronde(), { type: "draw", seat: "east" }).state;
    const { state, rejected } = applyAction(s, { type: "discard", seat: "east", tileIndex: 99 });
    expect(rejected?.code).toBe("TILE_NOT_IN_HAND");
    expect(state).toBe(s);
  });

  it("menolak buang sebelum menarik tile", () => {
    const s = ronde();
    const { rejected } = applyAction(s, { type: "discard", seat: "east", tileIndex: 0 });
    expect(rejected?.code).toBe("WRONG_PHASE");
  });
});

describe("aksi declareWin", () => {
  it("menolak tangan yang tidak sah tanpa mengubah state", () => {
    const s = applyAction(ronde(), { type: "draw", seat: "east" }).state;
    const { state, rejected } = applyAction(s, { type: "declareWin", seat: "east" });
    expect(rejected?.code).toBe("NOT_A_WINNING_HAND");
    expect(state).toBe(s);
  });

  it("menerima tangan menang dan mengakhiri ronde", () => {
    const s = applyAction(ronde(), { type: "draw", seat: "east" }).state;
    // susun tangan east menjadi tangan menang yang pasti
    const menang = [
      { suit: "man" as const, rank: 1 },
      { suit: "man" as const, rank: 2 },
      { suit: "man" as const, rank: 3 },
      { suit: "man" as const, rank: 4 },
      { suit: "man" as const, rank: 5 },
      { suit: "man" as const, rank: 6 },
      { suit: "man" as const, rank: 7 },
      { suit: "man" as const, rank: 8 },
      { suit: "man" as const, rank: 9 },
      { suit: "pin" as const, rank: 2 },
      { suit: "pin" as const, rank: 3 },
      { suit: "pin" as const, rank: 4 },
      { suit: "sou" as const, rank: 5 },
      { suit: "sou" as const, rank: 5 },
    ];
    const palsu: RoundState = {
      ...s,
      players: s.players.map((p, i) => (i === 0 ? { ...p, hand: menang } : p)),
    };
    const { state, rejected } = applyAction(palsu, { type: "declareWin", seat: "east" });
    expect(rejected).toBeUndefined();
    expect(state.phase).toBe("finished");
    expect(hasilRonde(state)).toEqual({ jenis: "menang", seat: "east" });
  });

  it("menolak aksi apa pun setelah ronde selesai", () => {
    const selesai: RoundState = {
      ...ronde(),
      phase: "finished",
      result: { jenis: "seri" },
    };
    const { rejected } = applyAction(selesai, { type: "draw", seat: "east" });
    expect(rejected?.code).toBe("WRONG_PHASE");
  });
});

describe("kondisi dinding habis", () => {
  it("ronde berakhir seri saat dinding kosong setelah pembuangan", () => {
    const s: RoundState = {
      ...ronde(),
      wall: [{ suit: "sou", rank: 9 }],
    };
    const sebelum = totalTile(s);
    const ditarik = applyAction(s, { type: "draw", seat: "east" }).state;
    expect(ditarik.wall).toHaveLength(0);
    const { state } = applyAction(ditarik, { type: "discard", seat: "east", tileIndex: 0 });
    expect(state.phase).toBe("finished");
    expect(hasilRonde(state)).toEqual({ jenis: "seri" });
    expect(totalTile(state)).toBe(sebelum);
  });
});

describe("aksi startRound", () => {
  it("memulai ronde baru hanya setelah ronde selesai", () => {
    const berjalan = ronde();
    expect(applyAction(berjalan, { type: "startRound" }).rejected?.code).toBe("WRONG_PHASE");

    const selesai: RoundState = { ...berjalan, phase: "finished", result: { jenis: "seri" } };
    const { state } = applyAction(selesai, { type: "startRound" }, rngUrut());
    expect(state.phase).toBe("draw");
    expect(state.players[0].hand).toHaveLength(13);
    expect(hasilRonde(state)).toBeNull();
  });
});

describe("selector", () => {
  it("hanya mengembalikan tangan pemain manusia", () => {
    const s = ronde();
    expect(tanganPemainAktif(s)).toHaveLength(13);
  });

  it("hanya membocorkan jumlah tile lawan, bukan jenisnya", () => {
    const lawan = jumlahTertutupLawan(ronde());
    expect(lawan).toHaveLength(3);
    for (const l of lawan) {
      expect(Object.keys(l).sort()).toEqual(["jumlah", "seat"]);
      expect(l.jumlah).toBe(13);
    }
  });

  it("menyebut aksi yang tersedia sesuai fase", () => {
    const s = ronde();
    expect(ringkasanGiliran(s).aksiTersedia).toEqual(["draw"]);
    const ditarik = applyAction(s, { type: "draw", seat: "east" }).state;
    expect(ringkasanGiliran(ditarik).aksiTersedia).toEqual(["discard", "declareWin"]);
  });
});
