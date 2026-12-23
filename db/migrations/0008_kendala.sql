-- Ruang obrolan: "tanya" (tanya jawab antar pengguna) dan "kendala" (lapor soal keliru atau kendala ke pengembang).
ALTER TABLE posts ADD COLUMN ruang TEXT NOT NULL DEFAULT 'tanya';
CREATE INDEX posts_ruang ON posts (ruang, dibuat_pada);
