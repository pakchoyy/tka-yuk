-- Batas nilai kesiapan bisa diatur guru untuk tiap kelas.
ALTER TABLE classes ADD COLUMN batas_hampir INTEGER NOT NULL DEFAULT 50;
ALTER TABLE classes ADD COLUMN batas_siap INTEGER NOT NULL DEFAULT 75;
