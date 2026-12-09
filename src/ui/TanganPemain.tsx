import type { CSSProperties } from "react";
import type { RoundState, Seat } from "../game/state";
import { jumlahTertutupLawan, pemainManusia } from "../game/state";
import { urutTetapIndeks } from "../game/tiles";
import { Tile } from "./Tile";
import { GAMBAR_PUNGGUNG } from "./tileAsset";

interface Props {
  state: RoundState;
  onBuang: (tileIndex: number) => void;
  bisaBuang: boolean;
}

const barisLawan: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 6,
  padding: "4px 0",
  borderBottom: "1px dashed #e4ded2",
};

const namaSeat: CSSProperties = {
  fontSize: 11,
  width: 46,
  flexShrink: 0,
  opacity: 0.75,
  textAlign: "right",
};

const deret: CSSProperties = { display: "flex", gap: 2, flexWrap: "wrap", alignItems: "center" };

export function TanganPemain({ state, onBuang, bisaBuang }: Props) {
  const manusia = pemainManusia(state);
  const tangan = manusia ? urutTetapIndeks(manusia.hand) : [];
  const lawan = jumlahTertutupLawan(state);

  return (
    <section aria-label="Tangan kamu dan lawan" style={{ width: "100%" }}>
      {lawan.map((l) => {
        const pemain = state.players.find((p) => p.seat === l.seat);
        return (
          <div key={l.seat} style={barisLawan}>
            <span style={namaSeat}>{labelSeat(l.seat)}</span>
            <div style={deret}>
              {Array.from({ length: l.jumlah }, (_, i) => (
                <img
                  key={i}
                  src={GAMBAR_PUNGGUNG}
                  alt=""
                  aria-hidden="true"
                  style={{ width: 16, height: 22, display: "block" }}
                />
              ))}
            </div>
            <div style={{ ...deret, marginLeft: 4, opacity: 0.9 }}>
              {pemain?.discards.map((tile, i) => (
                <Tile key={`${tile.suit}${tile.rank}-${i}`} tile={tile} kecil />
              ))}
            </div>
          </div>
        );
      })}

      <div style={{ ...deret, justifyContent: "flex-end", padding: "6px 0 2px" }}>
        <span style={{ ...namaSeat, width: "auto" }}>buanganmu</span>
        {manusia?.discards.map((tile, i) => (
          <Tile key={`${tile.suit}${tile.rank}-${i}`} tile={tile} kecil />
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(44px, 1fr))",
          gap: 4,
          paddingTop: 6,
          borderTop: "1px solid #e2dcd0",
        }}
      >
        {tangan.map(({ tile, indeks }) => (
          <Tile
            key={`${tile.suit}-${tile.rank}-${indeks}`}
            tile={tile}
            onClick={bisaBuang ? () => onBuang(indeks) : undefined}
          />
        ))}
      </div>
    </section>
  );
}

function labelSeat(seat: Seat): string {
  const peta: Record<Seat, string> = { east: "Timur", south: "Selatan", west: "Barat", north: "Utara" };
  return peta[seat];
}
