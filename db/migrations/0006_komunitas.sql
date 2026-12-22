-- Ruang diskusi (hanya akun wali/guru) dan sertifikat penyelesaian.
CREATE TABLE posts (
  id TEXT PRIMARY KEY,
  induk TEXT REFERENCES posts(id) ON DELETE CASCADE,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  isi TEXT NOT NULL CHECK (length(isi) BETWEEN 2 AND 1000),
  dibuat_pada INTEGER NOT NULL,
  dilaporkan_pada INTEGER,
  disembunyikan_pada INTEGER
);
CREATE INDEX posts_induk ON posts(induk, dibuat_pada);
CREATE TABLE certificates (
  kode TEXT PRIMARY KEY,
  attempt_id TEXT NOT NULL UNIQUE REFERENCES attempts(id) ON DELETE CASCADE,
  dibuat_pada INTEGER NOT NULL
);
