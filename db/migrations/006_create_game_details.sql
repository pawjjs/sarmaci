CREATE TABLE game_jokers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    joker_id INTEGER NOT NULL REFERENCES jokers(id) ON DELETE RESTRICT,
    position INTEGER NOT NULL CHECK (position >= 1),
    acquired_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (game_id, position)
);

CREATE TABLE game_rounds (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id INTEGER NOT NULL REFERENCES games(id) ON DELETE CASCADE,
    ante INTEGER NOT NULL CHECK (ante >= 1),
    round_number INTEGER NOT NULL CHECK (round_number >= 1),
    hand_type TEXT NOT NULL,
    cards_played TEXT NOT NULL,
    chips INTEGER NOT NULL CHECK (chips >= 0),
    mult REAL NOT NULL CHECK (mult >= 1),
    points_scored INTEGER NOT NULL CHECK (points_scored >= 0),
    played_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_game_jokers_game_id ON game_jokers (game_id);
CREATE INDEX idx_game_rounds_game_id ON game_rounds (game_id);
