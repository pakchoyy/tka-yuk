-- Kelas guru. Anak hanya masuk kelas bila walinya sendiri memasukkan kode dan menyetujui.
CREATE TABLE classes (
  id TEXT PRIMARY KEY,
  guru_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  nama TEXT NOT NULL CHECK (length(nama) BETWEEN 1 AND 40),
  kode TEXT NOT NULL UNIQUE,
  dibuat_pada INTEGER NOT NULL
);
CREATE INDEX classes_guru ON classes(guru_id);
CREATE TABLE memberships (
  class_id TEXT NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  learner_id TEXT NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  disetujui_pada INTEGER NOT NULL,
  PRIMARY KEY (class_id, learner_id)
);
