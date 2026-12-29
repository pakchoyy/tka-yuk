-- Ulasan dari pengguna yang sudah masuk: satu per akun, langsung tampil, bisa disembunyikan admin.
CREATE TABLE reviews (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  nama TEXT NOT NULL,
  peran TEXT NOT NULL CHECK (peran IN ('ortu', 'guru')),
  bintang INTEGER NOT NULL CHECK (bintang BETWEEN 1 AND 5),
  isi TEXT NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  disembunyikan_pada INTEGER
);
CREATE INDEX reviews_tampil ON reviews (disembunyikan_pada, dibuat_pada);
