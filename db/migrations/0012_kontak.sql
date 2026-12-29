-- Data orang tua dan guru: satu peran per akun dan nomor WhatsApp. "promo" = setuju menerima kabar aplikasi lain.
CREATE TABLE kontak (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  peran TEXT NOT NULL CHECK (peran IN ('ortu','guru')),
  wa TEXT NOT NULL CHECK (length(wa) BETWEEN 10 AND 15),
  promo INTEGER NOT NULL DEFAULT 0 CHECK (promo IN (0,1)),
  diisi_pada INTEGER NOT NULL
);
