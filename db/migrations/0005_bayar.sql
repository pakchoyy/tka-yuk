CREATE TABLE settings (kunci TEXT PRIMARY KEY, nilai TEXT NOT NULL);
-- Akses berbayar diberikan manual oleh admin per akun wali.
CREATE TABLE entitlements (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  sampai INTEGER NOT NULL,
  oleh TEXT NOT NULL,
  diubah_pada INTEGER NOT NULL
);
