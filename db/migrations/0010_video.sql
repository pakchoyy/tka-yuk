-- Video penjelasan per materi, diunggah admin. Isi disimpan per potongan (base64) karena R2 belum aktif di akun ini.
CREATE TABLE video (
  id TEXT PRIMARY KEY,
  materi TEXT NOT NULL,
  jenis TEXT NOT NULL,
  ukuran INTEGER NOT NULL,
  siap INTEGER NOT NULL DEFAULT 0,
  dibuat_pada INTEGER NOT NULL
);
CREATE INDEX video_materi ON video (materi, siap);
CREATE TABLE video_potong (
  id TEXT NOT NULL,
  n INTEGER NOT NULL,
  isi TEXT NOT NULL,
  PRIMARY KEY (id, n)
);
