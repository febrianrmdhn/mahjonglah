import { useEffect, useReducer } from "react";
import { langkahBot } from "./game/bots";
import { adalahMenang } from "./game/win";
import { tanganPemainAktif } from "./game/state";
import {
  applyAction,
  createRound,
  pemainManusia,
  type Action,
  type RoundState,
} from "./game/state";
import { BarAksi } from "./ui/BarAksi";
import { HasilRonde } from "./ui/HasilRonde";
import { Papan } from "./ui/Papan";
import { TanganPemain } from "./ui/TanganPemain";

interface UiState {
  round: RoundState;
  pesan?: string;
}

function reducer(state: UiState, action: Action): UiState {
  const hasil = applyAction(state.round, action);
  return { round: hasil.state, pesan: hasil.rejected?.message };
}

export default function App() {
  const [ui, dispatch] = useReducer(reducer, undefined, (): UiState => ({
    round: createRound({ rng: Math.random, humanSeat: "east" }),
  }));

  const round = ui.round;
  const manusia = pemainManusia(round)?.seat ?? "east";
  const giliranManusia = round.activeSeat === manusia && round.phase !== "finished";
  const bisaTarik = giliranManusia && round.phase === "draw";
  const bisaBuang = giliranManusia && round.phase === "discard";
  // Tombol menang hanya menyala kalau tangan benar-benar sudah memenuhi syarat,
  // supaya pemain baru tidak menebak-nebak.
  const bisaMenang = bisaBuang && adalahMenang(tanganPemainAktif(round));

  // Giliran bot berjalan otomatis, satu langkah per jeda supaya bisa diikuti mata.
  useEffect(() => {
    if (round.phase === "finished") return;
    const aktif = round.players.find((p) => p.seat === round.activeSeat);
    if (!aktif || aktif.kind !== "bot") return;

    const id = setTimeout(() => {
      dispatch(langkahBot(round, round.activeSeat, Math.random));
    }, 420);
    return () => clearTimeout(id);
  }, [round]);

  const status = round.phase === "finished"
    ? "Ronde selesai"
    : !giliranManusia
      ? "Bot sedang bermain"
      : round.phase === "draw"
        ? "Tekan Tarik Tile"
        : "Pilih satu tile untuk dibuang";

  return (
    <main
      style={{
        fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        maxWidth: 720,
        margin: "0 auto",
        padding: "12px clamp(8px, 3vw, 20px) 0",
        color: "#1f1f1f",
      }}
    >
      <header style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
        <h1 style={{ fontSize: "clamp(1.1rem, 4vw, 1.4rem)", margin: "4px 0 8px" }}>Mahjong Hong Kong</h1>
        <span style={{ fontSize: 12, opacity: 0.6 }}>lawan 3 bot</span>
      </header>

      <Papan state={round} />

      <p role="status" style={{ textAlign: "center", fontSize: 14, margin: "10px 0", minHeight: 20 }}>
        {status}
      </p>

      <div style={{ flex: 1 }} />

      {round.phase === "finished" && round.result && (
        <div style={{ marginBottom: 12 }}>
          <HasilRonde result={round.result} onRondeBaru={() => dispatch({ type: "startRound" })} />
        </div>
      )}

      <TanganPemain
        state={round}
        bisaBuang={bisaBuang}
        onBuang={(tileIndex) => dispatch({ type: "discard", seat: manusia, tileIndex })}
      />

      <BarAksi
        phase={round.phase}
        bisaTarik={bisaTarik}
        bisaMenang={bisaMenang}
        pesan={ui.pesan}
        onTarik={() => dispatch({ type: "draw", seat: manusia })}
        onMenang={() => dispatch({ type: "declareWin", seat: manusia })}
      />
    </main>
  );
}
