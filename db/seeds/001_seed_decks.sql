INSERT INTO decks (code, name, description)
VALUES
    ('basic', 'Podstawowa', 'Podstawowa talia dostępna w grze.'),
    ('red', 'Czerwona', 'Dodatkowe odrzucenie (+1 discard) w każdej rundzie.'),
    ('blue', 'Niebieska', 'Dodatkowa ręka (+1 hand) do zagrania w każdej rundzie.'),
    ('yellow', 'Złota', 'Rozpoczynasz rozgrywkę z dodatkową gotówką.')
ON CONFLICT(code) DO NOTHING;
