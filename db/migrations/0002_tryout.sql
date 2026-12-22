-- Tryout: satu baris per percobaan; jawaban disimpan sebagai JSON supaya hemat tulis.
CREATE TABLE attempts (
  id TEXT PRIMARY KEY,
  learner_id TEXT NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
  paket TEXT NOT NULL,
  mulai INTEGER NOT NULL, tenggat INTEGER NOT NULL, selesai INTEGER,
  benar INTEGER, skor INTEGER,
  jawaban TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX attempts_learner ON attempts(learner_id, mulai DESC);
-- Paling banyak satu percobaan berjalan per anak per paket.
CREATE UNIQUE INDEX attempts_berjalan ON attempts(learner_id, paket) WHERE selesai IS NULL;
