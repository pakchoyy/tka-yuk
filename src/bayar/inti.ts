// Akses berbayar (manual, tanpa penyedia pembayaran). Mati secara bawaan; dinyalakan admin.
export type Atur = { aktif: boolean; harga: number; hari: number; bebas: string[]; cara: string };
export async function atur(db: D1Database): Promise<Atur> {
  const r = (await db.prepare("SELECT kunci, nilai FROM settings").all()).results as Array<{ kunci: string; nilai: string }>;
  const s = new Map(r.map((x) => [x.kunci, x.nilai]));
  return { aktif: s.get("aktif") === "1", harga: Number(s.get("harga") ?? 25000), hari: Number(s.get("hari") ?? 180), bebas: (s.get("bebas") ?? "matematika-1,bahasa-indonesia-1").split(",").filter(Boolean), cara: s.get("cara") ?? "" };
}
export async function simpanAtur(db: D1Database, a: Atur) {
  const q = db.prepare("INSERT OR REPLACE INTO settings (kunci, nilai) VALUES (?, ?)");
  await db.batch(Object.entries({ aktif: a.aktif ? "1" : "0", harga: String(a.harga), hari: String(a.hari), bebas: a.bebas.join(","), cara: a.cara }).map(([k, v]) => q.bind(k, v)));
}
export const sampai = async (db: D1Database, userId: string) =>
  ((await db.prepare("SELECT sampai FROM entitlements WHERE user_id = ?").bind(userId).all()).results[0] as { sampai: number } | undefined)?.sampai ?? 0;
export const bolehPaket = async (db: D1Database, userId: string, paket: string, now: number) => {
  const a = await atur(db);
  return !a.aktif || a.bebas.includes(paket) || (await sampai(db, userId)) > now;
};
// Menambah dari sisa masa aktif, bukan menimpa.
export async function beri(db: D1Database, userId: string, hari: number, oleh: string, now: number) {
  await db.prepare("INSERT OR REPLACE INTO entitlements (user_id, sampai, oleh, diubah_pada) VALUES (?,?,?,?)").bind(userId, Math.max(now, await sampai(db, userId)) + hari * 86400_000, oleh, now).all();
}
export const cabut = async (db: D1Database, userId: string) => { await db.prepare("DELETE FROM entitlements WHERE user_id = ?").bind(userId).all(); };
export const rupiah = (n: number) => "Rp" + n.toLocaleString("id-ID");
