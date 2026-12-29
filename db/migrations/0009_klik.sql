-- Penghitung klik per hari tanpa identitas pengguna.
CREATE TABLE klik (
  nama TEXT NOT NULL CHECK (nama IN ('traktir','qris')),
  hari TEXT NOT NULL,
  n INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (nama, hari)
);
