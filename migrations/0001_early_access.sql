-- Early-access sign-ups from the form on bharatforeseez.com.
-- One row per email. Times are India time (IST).
-- Never edit this file after it has run; add a new numbered file instead.
CREATE TABLE early_access (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,            -- stored in lower case
  phone         TEXT,                            -- optional
  city          TEXT,                            -- optional
  age_confirmed TEXT NOT NULL DEFAULT 'yes' CHECK (age_confirmed = 'yes'),
  source        TEXT NOT NULL CHECK (source IN ('live', 'preview')),
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now', '+5 hours', '+30 minutes')),
  updated_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%d %H:%M:%S', 'now', '+5 hours', '+30 minutes'))
);
