import type { CSSProperties } from "react";
import type { Phase } from "../game/state";

interface Props {
  phase: Phase;
  bisaTarik: boolean;
  bisaMenang: boolean;
  pesan?: string;
  onTarik: () => void;
  onMenang: () => void;
}

const wadah: CSSProperties = {
  position: "sticky",
  bottom: 0,
  marginTop: 8,
  padding: "10px 4px calc(10px + env(safe-area-inset-bottom))",
  background: "linear-gradient(rgba(243,240,232,0.65), #f3f0e8 45%)",
  backdropFilter: "blur(6px)",
};

const bar: CSSProperties = {
  display: "flex",
  gap: 8,
  alignItems: "center",
  justifyContent: "center",
};

const tombol: CSSProperties = {
  minHeight: 48,
  flex: "1 1 0",
  maxWidth: 220,
  padding: "12px 16px",
  borderRadius: 10,
  border: "1px solid #b9b2a5",
  background: "#fff",
  fontSize: 16,
  fontWeight: 600,
  cursor: "pointer",
};

const utama: CSSProperties = { ...tombol, background: "#2f7d32", color: "#fff", borderColor: "#2f7d32" };

const mati: CSSProperties = { ...tombol, opacity: 0.45, cursor: "not-allowed" };

export function BarAksi({ phase, bisaTarik, bisaMenang, pesan, onTarik, onMenang }: Props) {
  const selesai = phase === "finished";
  if (selesai) return null;

  return (
    <div style={wadah}>
      {pesan && (
        <p
          role="alert"
          style={{ textAlign: "center", color: "#a03030", margin: "0 0 8px", fontSize: 14 }}
        >
          {pesan}
        </p>
      )}
      <div style={bar}>
        <button
          type="button"
          style={bisaTarik ? utama : mati}
          onClick={onTarik}
          disabled={!bisaTarik}
        >
          Tarik Tile
        </button>
        <button
          type="button"
          style={bisaMenang ? utama : mati}
          onClick={onMenang}
          disabled={!bisaMenang}
        >
          Saya Menang
        </button>
      </div>
    </div>
  );
}
