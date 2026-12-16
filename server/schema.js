// PostgreSQL schema for N4 Academy. Applied automatically on first connection.
// The same SQL can be pasted into the Supabase / Neon SQL editor.
const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  username text NOT NULL,
  username_lower text NOT NULL UNIQUE,
  email text NOT NULL,
  email_lower text NOT NULL UNIQUE,
  salt text NOT NULL,
  password_hash text NOT NULL,
  goal_new_words integer NOT NULL DEFAULT 10 CHECK (goal_new_words BETWEEN 1 AND 200),
  goal_flashcards integer NOT NULL DEFAULT 15 CHECK (goal_flashcards BETWEEN 1 AND 500),
  goal_minutes integer NOT NULL DEFAULT 20 CHECK (goal_minutes BETWEEN 5 AND 600),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_user_idx ON sessions(user_id);
CREATE INDEX IF NOT EXISTS sessions_expires_idx ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS decks (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'Бусад',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, user_id)
);
CREATE INDEX IF NOT EXISTS decks_user_idx ON decks(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS cards (
  id text PRIMARY KEY,
  deck_id text NOT NULL,
  user_id text NOT NULL,
  japanese text NOT NULL,
  hiragana text NOT NULL DEFAULT '',
  romaji text NOT NULL DEFAULT '',
  meaning text NOT NULL,
  example text NOT NULL DEFAULT '',
  example_translation text NOT NULL DEFAULT '',
  notes text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT cards_deck_owner_fk FOREIGN KEY (deck_id, user_id) REFERENCES decks(id, user_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS cards_deck_idx ON cards(deck_id, created_at);
CREATE INDEX IF NOT EXISTS cards_user_idx ON cards(user_id);

CREATE TABLE IF NOT EXISTS reviews (
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_key text NOT NULL,
  card_type text NOT NULL DEFAULT 'vocab',
  deck_key text NOT NULL DEFAULT '',
  interval_days double precision NOT NULL DEFAULT 0,
  ease double precision NOT NULL DEFAULT 2.3,
  due_at timestamptz NOT NULL,
  times_seen integer NOT NULL DEFAULT 0,
  known_count integer NOT NULL DEFAULT 0,
  last_rating text NOT NULL DEFAULT 'good',
  last_reviewed_at timestamptz NOT NULL DEFAULT now(),
  first_seen_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_key)
);
CREATE INDEX IF NOT EXISTS reviews_due_idx ON reviews(user_id, due_at);

CREATE TABLE IF NOT EXISTS progress (
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type text NOT NULL,
  item_id text NOT NULL,
  title text NOT NULL DEFAULT '',
  completed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, type, item_id)
);

CREATE TABLE IF NOT EXISTS quiz_results (
  id text PRIMARY KEY,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quiz_id text NOT NULL,
  title text NOT NULL,
  score integer NOT NULL,
  total integer NOT NULL,
  accuracy integer NOT NULL,
  results jsonb NOT NULL DEFAULT '[]'::jsonb,
  recommendations jsonb NOT NULL DEFAULT '[]'::jsonb,
  duration_sec integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS quiz_results_user_idx ON quiz_results(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS bookmarks (
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_key text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, card_key)
);

CREATE TABLE IF NOT EXISTS daily_activity (
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  activity_date text NOT NULL,
  seconds integer NOT NULL DEFAULT 0,
  flashcards integer NOT NULL DEFAULT 0,
  correct integer NOT NULL DEFAULT 0,
  incorrect integer NOT NULL DEFAULT 0,
  lessons integer NOT NULL DEFAULT 0,
  quizzes integer NOT NULL DEFAULT 0,
  new_words integer NOT NULL DEFAULT 0,
  new_kanji integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, activity_date)
);
CREATE INDEX IF NOT EXISTS daily_activity_user_date_idx ON daily_activity(user_id, activity_date DESC);
`;

module.exports = { SCHEMA_SQL };
