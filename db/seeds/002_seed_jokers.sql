INSERT INTO jokers (code, name, description, rarity, effect_type, effect_value, price)
VALUES
    ('joker_classic', 'Joker', 'Dodaje +4 do mnożnika każdej zagranej ręki.', 'common', 'add_mult', 4, 2),
    ('sly_joker', 'Sprytny Joker', 'Dodaje +50 żetonów, gdy zagrana ręka zawiera Parę.', 'common', 'add_chips', 50, 3),
    ('golden_joker', 'Złoty Joker', 'Daje +4$ na koniec każdej rundy.', 'common', 'add_money', 4, 6),
    ('jolly_joker', 'Wesoły Joker', 'Dodaje +8 do mnożnika, gdy ręka zawiera Parę.', 'common', 'add_mult', 8, 3),
    ('droll_joker', 'Zabawny Joker', 'Dodaje +10 do mnożnika, gdy ręka zawiera Kolor.', 'uncommon', 'add_mult', 10, 4),
    ('blue_joker', 'Niebieski Joker', 'Dodaje +80 żetonów za pozostałe karty w talii.', 'uncommon', 'add_chips', 80, 5),
    ('baron', 'Baron', 'Mnoży wynik x1.5 za każdego Króla na ręce.', 'rare', 'mul_mult', 1.5, 8),
    ('triboulet', 'Trybulet', 'Mnoży wynik x2 za zagranych Królów i Damy.', 'legendary', 'mul_mult', 2, 12)
ON CONFLICT(code) DO NOTHING;
