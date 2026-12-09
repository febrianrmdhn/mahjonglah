/**
 * Penjaga lapisan: konstitusi prinsip I melarang src/game/ menyentuh React, UI, atau DOM.
 * Test ini membaca isi folder, bukan menjalankan modul.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const DIR_GAME = join(process.cwd(), "src/game");

function fileSumber(dir: string): string[] {
  const hasil: string[] = [];
  for (const nama of readdirSync(dir)) {
    const path = join(dir, nama);
    if (statSync(path).isDirectory()) {
      hasil.push(...fileSumber(path));
    } else if (nama.endsWith(".ts") && !nama.endsWith(".test.ts")) {
      hasil.push(path);
    }
  }
  return hasil;
}

describe("batas lapisan src/game", () => {
  const files = fileSumber(DIR_GAME);

  it("ada file sumber yang diperiksa", () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it("tidak mengimpor React", () => {
    const pelanggar = files.filter((f) => /from\s+["']react/.test(readFileSync(f, "utf8")));
    expect(pelanggar).toEqual([]);
  });

  it("tidak mengimpor dari src/ui", () => {
    const pelanggar = files.filter((f) => /from\s+["'].*\/ui\//.test(readFileSync(f, "utf8")));
    expect(pelanggar).toEqual([]);
  });

  it("tidak memakai API browser", () => {
    const dilarang = /\b(window|document|localStorage|navigator)\s*\./;
    const pelanggar = files.filter((f) => dilarang.test(readFileSync(f, "utf8")));
    expect(pelanggar).toEqual([]);
  });
});
