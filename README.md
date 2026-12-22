# TKA Yuk

Latihan soal TKA SD dalam gaya buku cerita: peta petualangan, misi, latihan, pembahasan, dan Buku Ulanganku.
Cloudflare Worker (Hono + TypeScript), situs: tka-yuk.web.id. Skor di sini adalah **skor latihan**, bukan skor TKA resmi.

```
npm install
npm test                 # 34 tes (node:test, perlu Node 22)
npx tsc --noEmit
npx wrangler dev --local --port 8788 --ip 127.0.0.1
```

Status, rancangan, dan serah-terima: `docs/STATUS.md`, `docs/TAHAP3_RANCANGAN.md`, `docs/HANDOFF_SESI_TKA.md`.
Aturan kerja: satu tahap per giliran lalu berhenti untuk review; AI mati; tidak ada deploy atau pembayaran tanpa perintah pemilik.
