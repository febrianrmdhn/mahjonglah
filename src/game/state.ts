/** State ronde dan transisinya. Semua fungsi murni; rng dioper sebagai parameter. */
import { createDeck, shuffle, sortHand } from "./tiles";
import type { Tile } from "./tiles";
import { adalahMenang } from "./win";

export type Seat = "east" | "south" | "west" | "north";
export const URUTAN_SEAT: readonly Seat[] = ["east", "south", "west", "north"];

export type Phase = "draw" | "discard" | "finished";
export type Kind = "human" | "bot";

export interface Player {
  seat: Seat;
  kind: Kind;
  hand: Tile[];
  discards: Tile[];
}

export interface Discard {
  tile: Tile;
  seat: Seat;
}

export type RoundResult = { jenis: "menang"; seat: Seat } | { jenis: "seri" };

export interface RoundState {
  wall: Tile[];
  players: Player[];
  activeSeat: Seat;
  phase: Phase;
  lastDiscard?: Discard;
  result?: RoundResult;
}

export type Action =
  | { type: "draw"; seat: Seat }
  | { type: "discard"; seat: Seat; tileIndex: number }
  | { type: "declareWin"; seat: Seat }
  | { type: "startRound" };

export type RejectionCode =
  | "WRONG_PHASE"
  | "WRONG_SEAT"
  | "TILE_NOT_IN_HAND"
  | "NOT_A_WINNING_HAND"
  | "EMPTY_WALL";

export interface Rejection {
  code: RejectionCode;
  message: string;
}

export interface ActionResult {
  state: RoundState;
  rejected?: Rejection;
}

export interface CreateRoundOptions {
  rng?: () => number;
  humanSeat?: Seat;
}

const JUMLAH_AWAL = 13;

export function seatBerikut(seat: Seat): Seat {
  const i = URUTAN_SEAT.indexOf(seat);
  return URUTAN_SEAT[(i + 1) % URUTAN_SEAT.length];
}

export function createRound(options: CreateRoundOptions = {}): RoundState {
  const rng = options.rng ?? Math.random;
  const humanSeat = options.humanSeat ?? "east";
  const deck = shuffle(createDeck(), rng);

  const players: Player[] = URUTAN_SEAT.map((seat) => ({
    seat,
    kind: seat === humanSeat ? "human" : "bot",
    hand: [],
    discards: [],
  }));

  for (let i = 0; i < JUMLAH_AWAL; i += 1) {
    for (const player of players) player.hand.push(deck.pop()!);
  }

  return {
    wall: deck,
    players,
    activeSeat: "east",
    phase: "draw",
  };
}

function tolak(state: RoundState, code: RejectionCode, message: string): ActionResult {
  return { state, rejected: { code, message } };
}

function salin(state: RoundState): RoundState {
  return {
    wall: [...state.wall],
    players: state.players.map((p) => ({ ...p, hand: [...p.hand], discards: [...p.discards] })),
    activeSeat: state.activeSeat,
    phase: state.phase,
    lastDiscard: state.lastDiscard,
    result: state.result,
  };
}

/**
 * Menerapkan satu aksi. `rng` hanya dipakai oleh aksi startRound.
 * Aksi tidak sah mengembalikan state yang identik plus objek rejected.
 */
export function applyAction(
  state: RoundState,
  action: Action,
  rng: () => number = Math.random,
): ActionResult {
  if (action.type === "startRound") {
    if (state.phase !== "finished") {
      return tolak(state, "WRONG_PHASE", "Ronde masih berjalan.");
    }
    return { state: createRound({ rng, humanSeat: pemainManusia(state)?.seat }) };
  }

  if (state.phase === "finished") {
    return tolak(state, "WRONG_PHASE", "Ronde sudah selesai.");
  }

  if (action.seat !== state.activeSeat) {
    return tolak(state, "WRONG_SEAT", "Bukan giliranmu.");
  }

  if (action.type === "draw") {
    if (state.phase !== "draw") {
      return tolak(state, "WRONG_PHASE", "Kamu sudah menarik tile. Buang satu tile dulu.");
    }
    if (state.wall.length === 0) {
      return tolak(state, "EMPTY_WALL", "Dinding sudah habis.");
    }
    const next = salin(state);
    const tile = next.wall.pop()!;
    next.players.find((p) => p.seat === action.seat)!.hand.push(tile);
    next.phase = "discard";
    return { state: next };
  }

  if (action.type === "discard") {
    if (state.phase !== "discard") {
      return tolak(state, "WRONG_PHASE", "Tarik tile dulu sebelum membuang.");
    }
    const next = salin(state);
    const pemain = next.players.find((p) => p.seat === action.seat)!;
    const hand = pemain.hand;
    if (
      !Number.isInteger(action.tileIndex) ||
      action.tileIndex < 0 ||
      action.tileIndex >= hand.length
    ) {
      return tolak(state, "TILE_NOT_IN_HAND", "Tile itu tidak ada di tanganmu.");
    }
    const [tile] = hand.splice(action.tileIndex, 1);
    if (!tile) return tolak(state, "TILE_NOT_IN_HAND", "Tile itu tidak ada di tanganmu.");
    pemain.discards.push(tile);
    next.lastDiscard = { tile, seat: action.seat };
    next.activeSeat = seatBerikut(action.seat);
    next.phase = "draw";
    if (next.wall.length === 0) {
      next.phase = "finished";
      next.result = { jenis: "seri" };
    }
    return { state: next };
  }

  // declareWin
  if (state.phase !== "discard") {
    return tolak(state, "WRONG_PHASE", "Menang hanya bisa dideklarasikan setelah menarik tile.");
  }
  const pemain = state.players.find((p) => p.seat === action.seat)!;
  if (!adalahMenang(pemain.hand)) {
    return tolak(state, "NOT_A_WINNING_HAND", "Tanganmu belum memenuhi syarat menang.");
  }
  const next = salin(state);
  next.phase = "finished";
  next.result = { jenis: "menang", seat: action.seat };
  return { state: next };
}

// ---------------------------------------------------------------- selector

export function pemainManusia(state: RoundState): Player | undefined {
  return state.players.find((p) => p.kind === "human");
}

/** Tangan pemain manusia saja, urut supaya mudah dibaca. */
export function tanganPemainAktif(state: RoundState): Tile[] {
  const pemain = pemainManusia(state);
  return pemain ? sortHand(pemain.hand) : [];
}

/** Jumlah tile tiap lawan, tanpa membocorkan jenis tile. */
export function jumlahTertutupLawan(state: RoundState): { seat: Seat; jumlah: number }[] {
  return state.players
    .filter((p) => p.kind === "bot")
    .map((p) => ({ seat: p.seat, jumlah: p.hand.length }));
}

export interface RingkasanGiliran {
  activeSeat: Seat;
  phase: Phase;
  aksiTersedia: Action["type"][];
}

export function ringkasanGiliran(state: RoundState): RingkasanGiliran {
  if (state.phase === "finished") {
    return { activeSeat: state.activeSeat, phase: state.phase, aksiTersedia: ["startRound"] };
  }
  if (state.phase === "draw") {
    return { activeSeat: state.activeSeat, phase: state.phase, aksiTersedia: ["draw"] };
  }
  return { activeSeat: state.activeSeat, phase: state.phase, aksiTersedia: ["discard", "declareWin"] };
}

export function hasilRonde(state: RoundState): RoundResult | null {
  return state.result ?? null;
}

/** Untuk test konservasi: jumlah tile di tangan, dinding, dan buangan. */
export function totalTile(state: RoundState): number {
  const tangan = state.players.reduce((n, p) => n + p.hand.length, 0);
  const buangan = state.players.reduce((n, p) => n + p.discards.length, 0);
  return tangan + buangan + state.wall.length;
}

