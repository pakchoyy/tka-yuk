// Mengecilkan video di browser admin (WebCodecs lewat Mediabunny, MPL-2.0). Hasil bundel: src/materi/kompres.klien.txt
// Buat ulang: npm run kompres
import { ALL_FORMATS, BlobSource, BufferTarget, Conversion, Input, Mp4OutputFormat, Output, WebMOutputFormat, canEncodeAudio, canEncodeVideo } from "mediabunny";

const genap = (n) => Math.max(2, Math.round(n / 2) * 2);
// Pesan yang boleh ditampilkan apa adanya.
class Pesan extends Error {}

window.kecilkanVideo = async (file, maks, kabar) => {
  if (typeof VideoEncoder === "undefined") throw new Pesan("Browser ini belum bisa mengecilkan video. Buka lewat Chrome terbaru.");
  const input = new Input({ formats: ALL_FORMATS, source: new BlobSource(file) });
  try {
    const v = await input.getPrimaryVideoTrack().catch(() => null);
    if (!v) throw new Pesan("Berkas ini bukan video yang bisa dibaca.");
    const a = await input.getPrimaryAudioTrack(), durasi = await input.computeDuration();
    const lebar = await v.getDisplayWidth(), tinggi = await v.getDisplayHeight(), vk = await v.getCodec(), ak = a ? await a.getCodec() : null, pendek = Math.min(lebar, tinggi);
    // Sudah kecil dan bisa diputar di semua HP: tidak perlu diproses.
    if (file.size <= maks && vk === "avc" && (!a || ak === "aac" || ak === "mp3") && /mp4/.test(await input.getMimeType()) && pendek <= 720 && (file.size * 8) / durasi <= 1_600_000) return file;
    const suara = a ? 64_000 : 0;
    let laju = Math.min(1_200_000, (maks * 0.9 * 8) / durasi - suara);
    if (laju < 150_000) throw new Pesan("Video terlalu panjang. Paling lama sekitar 8 menit.");
    for (let ulang = 0; ; ulang++) {
      const sisi = laju >= 600_000 ? 720 : laju >= 300_000 ? 480 : 360, k = Math.min(1, sisi / pendek);
      const width = genap(lebar * k), height = genap(tinggi * k), bitrate = Math.round(laju);
      const mp4 = await canEncodeVideo("avc", { width, height, bitrate }), vc = mp4 ? "avc" : (await canEncodeVideo("vp9", { width, height, bitrate })) ? "vp9" : "vp8";
      const bisaAac = mp4 && a && (await canEncodeAudio("aac", { numberOfChannels: 1, sampleRate: 48_000, bitrate: suara }));
      // Tanpa pengubah AAC, suara AAC asli disalin apa adanya.
      const audio = !a ? undefined : bisaAac ? { codec: "aac", numberOfChannels: 1, sampleRate: 48_000, bitrate: suara } : mp4 && ak === "aac" ? { codec: "aac" } : { codec: "opus", numberOfChannels: 1, sampleRate: 48_000, bitrate: suara };
      const output = new Output({ format: mp4 ? new Mp4OutputFormat({ fastStart: "in-memory" }) : new WebMOutputFormat(), target: new BufferTarget() });
      const c = await Conversion.init({ input, output, tracks: "primary", video: { codec: vc, width, height, fit: "contain", frameRate: 30, bitrate, keyFrameInterval: 2, forceTranscode: true }, ...(audio ? { audio } : {}), showWarnings: false });
      const dibuang = c.discardedTracks.filter((x) => x.track === v || x.track === a);
      if (!c.isValid || dibuang.length) throw new Pesan("Browser ini tidak bisa mengolah format video itu. Coba Chrome di laptop, atau simpan ulang sebagai MP4.");
      c.onProgress = (p) => kabar(p);
      await c.execute();
      const hasil = new Blob([output.target.buffer], { type: mp4 ? "video/mp4" : "video/webm" });
      if (hasil.size <= maks) return hasil;
      if (ulang === 2) throw new Pesan("Video masih terlalu besar setelah dikecilkan. Potong durasinya dulu.");
      laju = Math.max(100_000, laju * 0.65);
    }
  } finally { input.dispose(); }
};
window.kecilkanVideo.Pesan = Pesan;
