import type { CSSProperties } from "react";
import type { RoundState, Seat } from "../game/state";
import { Tile } from "./Tile";

interface Props {
  state: RoundState;
}

const papan: CSSProperties = {
  width: "100%",
  border: "1px solid #d8d2c6",
  borderRadius: 10,
  background: "#f7f4ec",
  padding: "10px 12px",
  display: "flex",
  flexDirection: "column",
  gap: 8,
};

const label: CSSProperties = { fontSize: 12, opacity: 0.72 };

export function Papan({ state }: Props) {
  const giliran = state.activeSeat;
  const manusia = state.players.find((p) => p.kind === "human")?.seat;

  return (
    <section aria-label="Meja" style={papan}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between" }}>
        <div>
          <div style={label}>Giliran</div>
          <strong>{namaSeat(giliran)}</strong>
          {giliran === manusia && <span style={{ marginLeft: 6, fontSize: 12 }}>(kamu)</span>}
        </div>
        <div>
          <div style={label}>Dinding</div>
          <strong>{state.wall.length} tile</strong>
        </div>
        <div>
          <div style={label}>Tile terakhir dibuang</div>
          {state.lastDiscard ? (
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Tile tile={state.lastDiscard.tile} kecil />
              <span style={{ fontSize: 12 }}>{namaSeat(state.lastDiscard.seat)}</span>
            </span>
          ) : (
            <strong>belum ada</strong>
          )}
        </div>
      </div>
    </section>
  );
}

function namaSeat(seat: Seat): string {
  const peta: Record<Seat, string> = { east: "Timur", south: "Selatan", west: "Barat", north: "Utara" };
  return peta[seat];
}
