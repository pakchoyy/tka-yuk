// Penghitung klik Traktir kopi: hanya jumlah per hari, tanpa akun, IP, atau perangkat.
import type { Hono } from "hono";
import type { Env } from "./env";

const hariWib = (t: number) => new Date(t + 7 * 3600_000).toISOString().slice(0, 10);
export type Rekap = { nama: string; ini: number; pekan: number; semua: number };
export const rekapKlik = async (db: D1Database, kini: number) => (await db.prepare("SELECT nama, SUM(CASE WHEN hari = ? THEN n ELSE 0 END) ini, SUM(CASE WHEN hari >= ? THEN n ELSE 0 END) pekan, SUM(n) semua FROM klik GROUP BY nama")
  .bind(hariWib(kini), hariWib(kini - 6 * 86400_000)).all()).results as unknown as Rekap[];

export function pasangKlik(app: Hono<{ Bindings: Env }>) {
  app.post("/klik/:nama", async (c) => {
    const nama = c.req.param("nama"), db = c.env?.DB, batas = c.env?.BATAS_MASUK;
    if (nama !== "traktir" && nama !== "qris") return c.body(null, 404);
    if (c.req.header("sec-fetch-site") === "cross-site") return c.body(null, 403);
    if (db && (!batas || (await batas.limit({ key: `klik:${c.req.header("cf-connecting-ip") ?? "-"}` })).success))
      await db.prepare("INSERT INTO klik (nama, hari, n) VALUES (?, ?, 1) ON CONFLICT (nama, hari) DO UPDATE SET n = n + 1").bind(nama, hariWib(Date.now())).all();
    return c.body(null, 204);
  });
}
