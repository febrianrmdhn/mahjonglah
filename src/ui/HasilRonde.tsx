import type { CSSProperties } from "react";
import type { RoundResult, Seat } from "../game/state";

interface Props {
  result: RoundResult;
  onRondeBaru: () => void;
}

const kotak: CSSProperties = {
  border: "1px solid #cfe0cf",
  background: "#f1f8f1",
  borderRadius: 10,
  padding: "14px 16px",
  textAlign: "center",
};

export function HasilRonde({ result, onRondeBaru }: Props) {
  const judul =
    result.jenis === "seri"
      ? "Ronde berakhir seri"
      : result.seat === "east"
        ? "Kamu menang!"
        : `Bot ${namaSeat(result.seat)} menang`;

  return (
    <section style={kotak} aria-live="polite">
      <h2 style={{ fontSize: "1.05rem", margin: "0 0 6px" }}>{judul}</h2>
      <p style={{ fontSize: 13, opacity: 0.75, margin: "0 0 10px" }}>
        {result.jenis === "seri"
          ? "Tile di dinding habis sebelum ada yang menang."
          : "Tangan yang memenuhi syarat menang sudah dikunci."}
      </p>
      <button
        type="button"
        onClick={onRondeBaru}
        style={{
          minHeight: 44,
          padding: "10px 18px",
          borderRadius: 8,
          border: "1px solid #2f7d32",
          background: "#2f7d32",
          color: "#fff",
          fontWeight: 600,
          fontSize: 15,
          cursor: "pointer",
        }}
      >
        Ronde Baru
      </button>
    </section>
  );
}

function namaSeat(seat: Seat): string {
  const peta: Record<Seat, string> = { east: "Timur", south: "Selatan", west: "Barat", north: "Utara" };
  return peta[seat];
}
