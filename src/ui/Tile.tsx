import type { CSSProperties } from "react";
import { nameOf } from "../game/tiles";
import type { Tile as TileModel } from "../game/tiles";
import { gambarTile } from "./tileAsset";

interface Props {
  tile: TileModel;
  onClick?: () => void;
  kecil?: boolean;
}

const dasar: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  border: "1px solid #cfc7b8",
  borderRadius: 6,
  background: "#fffdf7",
  boxShadow: "0 1px 2px rgba(0,0,0,0.14), inset 0 -2px 0 #efe9dc",
  overflow: "hidden",
  lineHeight: 0,
  userSelect: "none",
  touchAction: "manipulation",
};

export function Tile({ tile, onClick, kecil }: Props) {
  const style: CSSProperties = {
    ...dasar,
    width: kecil ? 20 : "100%",
    height: kecil ? 27 : "auto",
    aspectRatio: kecil ? undefined : "3 / 4",
    cursor: onClick ? "pointer" : "default",
    transition: "transform 120ms ease",
  };

  const label = onClick ? `${nameOf(tile)}, tekan untuk membuang` : nameOf(tile);
  const gambar = (
    <img
      src={gambarTile(tile)}
      alt=""
      draggable={false}
      style={{ width: "100%", height: "100%", display: "block" }}
    />
  );

  if (!onClick) {
    return (
      <span style={style} role="img" aria-label={label}>
        {gambar}
      </span>
    );
  }

  return (
    <button
      type="button"
      style={style}
      onClick={onClick}
      aria-label={label}
      data-buang="true"
      className="tile-tombol"
    >
      {gambar}
    </button>
  );
}
