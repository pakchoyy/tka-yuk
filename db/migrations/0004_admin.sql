-- Perbaikan soal disimpan sebagai versi baru (tidak menimpa), jadi percobaan lama tidak berubah.
CREATE TABLE item_versions (
  butir TEXT NOT NULL,
  dibuat_pada INTEGER NOT NULL,
  oleh TEXT NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY (butir, dibuat_pada)
);
CREATE TABLE reports (
  id TEXT PRIMARY KEY,
  user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  butir TEXT NOT NULL,
  isi TEXT NOT NULL CHECK (length(isi) BETWEEN 5 AND 500),
  dibuat_pada INTEGER NOT NULL,
  selesai_pada INTEGER
);
CREATE INDEX reports_baru ON reports(selesai_pada, dibuat_pada DESC);
