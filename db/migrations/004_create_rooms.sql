CREATE TABLE rooms (
    code TEXT PRIMARY KEY,
    status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'in_progress', 'finished')),
    max_players INTEGER NOT NULL DEFAULT 2 CHECK (max_players >= 1),
    deck_id INTEGER REFERENCES decks(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE room_players (
    id TEXT PRIMARY KEY,
    room_code TEXT NOT NULL REFERENCES rooms(code) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
    nickname TEXT NOT NULL,
    slot INTEGER NOT NULL CHECK (slot IN (1, 2)),
    is_ready INTEGER NOT NULL DEFAULT 0 CHECK (is_ready IN (0, 1)),
    joined_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (room_code, slot)
);

CREATE INDEX idx_rooms_status ON rooms (status);
CREATE INDEX idx_room_players_room_code ON room_players (room_code);
CREATE INDEX idx_room_players_user_id ON room_players (user_id);
