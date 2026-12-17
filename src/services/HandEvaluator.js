const faceRanks = { J: 11, Q: 12, K: 13, A: 14 };

const handTable = {
'PiatkaKolor':    { chips: 160, mult: 16, chipsPerLevel: 50, multPerLevel: 3 },//flush five
'FullKolor' :     { chips: 140, mult: 14, chipsPerLevel: 40, multPerLevel: 4 },//flush house
'Piatka':         { chips: 120, mult: 12, chipsPerLevel: 35, multPerLevel: 3 },//five of a kind
'Poker':          { chips: 100, mult: 8, chipsPerLevel: 40, multPerLevel: 4 },//straight flush
'Kareta':         { chips: 60, mult: 7, chipsPerLevel: 30, multPerLevel: 3 },//4 of a kind
'Full':           { chips: 40, mult: 4, chipsPerLevel: 25, multPerLevel: 2 },//full house
'Kolor':          { chips: 35, mult: 4, chipsPerLevel: 15, multPerLevel: 2 },//flush
'Strit':          { chips: 30, mult: 4, chipsPerLevel: 30, multPerLevel: 3 },//straight
'Trojka':         { chips: 30, mult: 3, chipsPerLevel: 20, multPerLevel: 2 },//three of a kind
'Dwie pary':      { chips: 20, mult: 2, chipsPerLevel: 20, multPerLevel: 1 },//two pair
'Para':           { chips: 10, mult: 2, chipsPerLevel: 15, multPerLevel: 1 },//pair
'Wysoka karta':   { chips: 5,  mult: 1, chipsPerLevel: 10, multPerLevel: 1 },//high card
};

const rankOf = card => faceRanks[card.rank] ?? Number(card.rank);

function score(name, base, multiplier, ranks) {
    const cardPoints = ranks.reduce((total, rank) => total + (rank === 14 ? 11 : Math.min(rank, 10)), 0);
    return { name, points: (base + cardPoints) * multiplier };
}

export function scoreCards(name, scoringCards, level = 1) {
    const info = handTable[name];
    let chips = info.chips + (level - 1) * info.chipsPerLevel;
    const mult = info.mult + (level - 1) * info.multPerLevel;
    for (const card of scoringCards) {
        chips += cardChips(card);
    }
    return { name, level, chips, mult, points: chips * mult, scoringCards };
}

export function cardChips (card) {
    const rank = faceRanks[card.rank] ?? Number(card.rank);
    return rank === 14 ? 11 : Math.min(rank, 10);
}

export function evaluateHand(cards, levels = {}) {
    const sorted = [...cards].sort((a, b) => rankOf(a) - rankOf(b));
    const ranks = sorted.map(rankOf);
    const groups = new Map();
    for (const card of sorted) {
        const rank = rankOf(card);
        const group = groups.get(rank) ?? [];
        group.push(card);
        groups.set(rank, group);
    }

    const [largest, second] = [...groups.values()].sort((a, b) => b.length - a.length);
    const flush = cards.length === 5 && cards.every(card => card.suit === cards[0].suit);
    const straight = ranks.length === 5 && (
        ranks.every((rank, index) => rank === ranks[0] + index) ||
        ranks.join(',') === '2,3,4,5,14'
    );
    const fullHouse = largest.length === 3 && second?.length === 2;

    const result = (name, scoringCards) => scoreCards(name, scoringCards, levels[name] ?? 1);

    if (largest.length === 5 && flush) return result('PiatkaKolor', sorted);
    if (fullHouse && flush) return result('FullKolor', sorted);
    if (largest.length === 5) return result('Piatka', sorted);
    if (straight && flush) return result('Poker', sorted);
    if (largest.length === 4) return result('Kareta', largest);
    if (fullHouse) return result('Full', sorted);
    if (flush) return result('Kolor', sorted);
    if (straight) return result('Strit', sorted);
    if (largest.length === 3) return result('Trojka', largest);
    if (largest.length === 2 && second?.length === 2) return result('Dwie pary', [...largest, ...second]);
    if (largest.length === 2) return result('Para', largest);
    return result('Wysoka karta', [sorted.at(-1)]);
}