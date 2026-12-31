-- Tes di kelas: guru menulis nama panggilan, murid mengerjakan tanpa akun. Dihapus otomatis 90 hari setelah dibuat.
CREATE TABLE class_tests (
  id TEXT PRIMARY KEY,
  guru_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  judul TEXT NOT NULL CHECK (length(judul) BETWEEN 1 AND 40),
  paket TEXT NOT NULL,
  kode TEXT NOT NULL UNIQUE,
  dibuka INTEGER NOT NULL DEFAULT 1,
  dibuat_pada INTEGER NOT NULL
);
CREATE INDEX class_tests_guru ON class_tests(guru_id, dibuat_pada DESC);
CREATE TABLE class_test_students (
  id TEXT PRIMARY KEY,
  tes_id TEXT NOT NULL REFERENCES class_tests(id) ON DELETE CASCADE,
  urut INTEGER NOT NULL,
  nama TEXT NOT NULL CHECK (length(nama) BETWEEN 1 AND 30),
  kunci TEXT, -- sidik kunci perangkat murid; NULL = nama belum dipakai
  mulai INTEGER, tenggat INTEGER, selesai INTEGER, benar INTEGER, skor INTEGER,
  jawaban TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX class_test_students_tes ON class_test_students(tes_id, urut);
