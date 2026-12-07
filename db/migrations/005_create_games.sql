CREATE TABLE games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    room_code TEXT REFERENCES rooms(code) ON DELETE SET NULL,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    deck_id INTEGER NOT NULL REFERENCES decks(id) ON DELETE RESTRICT,
    status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'won', 'lost', 'abandoned')),
    ante INTEGER NOT NULL DEFAULT 1 CHECK (ante >= 1),
    round INTEGER NOT NULL DEFAULT 1 CHECK (round >= 1),
    score INTEGER NOT NULL DEFAULT 0 CHECK (score >= 0),
    target_score INTEGER NOT NULL DEFAULT 300 CHECK (target_score > 0),
    money INTEGER NOT NULL DEFAULT 4 CHECK (money >= 0),
    hands_left INTEGER NOT NULL DEFAULT 4 CHECK (hands_left >= 0),
    discards_left INTEGER NOT NULL DEFAULT 3 CHECK (discards_left >= 0),
    started_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    finished_at TEXT
);

CREATE INDEX idx_games_user_id ON games (user_id);
CREATE INDEX idx_games_room_code ON games (room_code);
CREATE INDEX idx_games_status ON games (status);
CREATE INDEX idx_games_score ON games (score DESC);
