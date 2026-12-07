CREATE TABLE jokers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    rarity TEXT NOT NULL CHECK (rarity IN ('common', 'uncommon', 'rare', 'legendary')),
    effect_type TEXT NOT NULL CHECK (effect_type IN ('add_chips', 'add_mult', 'mul_mult', 'add_money')),
    effect_value REAL NOT NULL,
    price INTEGER NOT NULL CHECK (price >= 0)
);

CREATE INDEX idx_jokers_rarity ON jokers (rarity);
CREATE INDEX idx_jokers_price ON jokers (price);
