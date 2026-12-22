-- Gambar slide halaman depan, diatur admin. Gambar kecil (maks 900 KB) disimpan langsung di D1.
CREATE TABLE slides (
  id TEXT PRIMARY KEY,
  judul TEXT NOT NULL,
  alt TEXT NOT NULL,
  tujuan TEXT NOT NULL DEFAULT '',
  urutan INTEGER NOT NULL DEFAULT 1,
  aktif INTEGER NOT NULL DEFAULT 1,
  jenis TEXT NOT NULL,
  gambar BLOB NOT NULL,
  dibuat_pada INTEGER NOT NULL
);
