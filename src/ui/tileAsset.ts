/** Peta tile ke berkas SVG dari FluffyStuff/riichi-mahjong-tiles (public domain). */
import Man1 from "../assets/tiles/Man1.svg";
import Man2 from "../assets/tiles/Man2.svg";
import Man3 from "../assets/tiles/Man3.svg";
import Man4 from "../assets/tiles/Man4.svg";
import Man5 from "../assets/tiles/Man5.svg";
import Man6 from "../assets/tiles/Man6.svg";
import Man7 from "../assets/tiles/Man7.svg";
import Man8 from "../assets/tiles/Man8.svg";
import Man9 from "../assets/tiles/Man9.svg";
import Pin1 from "../assets/tiles/Pin1.svg";
import Pin2 from "../assets/tiles/Pin2.svg";
import Pin3 from "../assets/tiles/Pin3.svg";
import Pin4 from "../assets/tiles/Pin4.svg";
import Pin5 from "../assets/tiles/Pin5.svg";
import Pin6 from "../assets/tiles/Pin6.svg";
import Pin7 from "../assets/tiles/Pin7.svg";
import Pin8 from "../assets/tiles/Pin8.svg";
import Pin9 from "../assets/tiles/Pin9.svg";
import Sou1 from "../assets/tiles/Sou1.svg";
import Sou2 from "../assets/tiles/Sou2.svg";
import Sou3 from "../assets/tiles/Sou3.svg";
import Sou4 from "../assets/tiles/Sou4.svg";
import Sou5 from "../assets/tiles/Sou5.svg";
import Sou6 from "../assets/tiles/Sou6.svg";
import Sou7 from "../assets/tiles/Sou7.svg";
import Sou8 from "../assets/tiles/Sou8.svg";
import Sou9 from "../assets/tiles/Sou9.svg";
import Ton from "../assets/tiles/Ton.svg";
import Nan from "../assets/tiles/Nan.svg";
import Shaa from "../assets/tiles/Shaa.svg";
import Pei from "../assets/tiles/Pei.svg";
import Chun from "../assets/tiles/Chun.svg";
import Hatsu from "../assets/tiles/Hatsu.svg";
import Haku from "../assets/tiles/Haku.svg";
import Back from "../assets/tiles/Back.svg";
import type { Tile } from "../game/tiles";

const ANGKA: Record<"man" | "pin" | "sou", readonly string[]> = {
  man: [Man1, Man2, Man3, Man4, Man5, Man6, Man7, Man8, Man9],
  pin: [Pin1, Pin2, Pin3, Pin4, Pin5, Pin6, Pin7, Pin8, Pin9],
  sou: [Sou1, Sou2, Sou3, Sou4, Sou5, Sou6, Sou7, Sou8, Sou9],
};

const ANGIN = [Ton, Nan, Shaa, Pei];
const NAGA = [Chun, Hatsu, Haku];

export const GAMBAR_PUNGGUNG = Back;

export function gambarTile(tile: Tile): string {
  if (tile.suit === "wind") return ANGIN[tile.rank - 1];
  if (tile.suit === "dragon") return NAGA[tile.rank - 1];
  return ANGKA[tile.suit][tile.rank - 1];
}
