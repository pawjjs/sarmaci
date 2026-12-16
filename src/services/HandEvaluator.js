const faceRanks = { J: 11, Q: 12, K: 13, A: 14 };

function score(name, base, multiplier, ranks) {
    const cardPoints = ranks.reduce((total, rank) => total + (rank === 14 ? 11 : Math.min(rank, 10)), 0);
    return { name, points: (base + cardPoints) * multiplier };
}

export function evaluateHand(cards) {
    const ranks = cards.map(card => faceRanks[card.rank] ?? Number(card.rank))
        .sort((a, b) => a - b);
    const groups = new Map();
    for (const rank of ranks) {
        const group = groups.get(rank) ?? [];
        group.push(rank);
        groups.set(rank, group);
    }

    const [largest, second] = [...groups.values()].sort((a, b) => b.length - a.length);
    const flush = cards.length === 5 && cards.every(card => card.suit === cards[0].suit);
    const straight = ranks.length === 5 && (
        ranks.every((rank, index) => rank === ranks[0] + index) ||
        ranks.join(',') === '2,3,4,5,14'
    );

    if (straight && flush) return score('Poker', 90, 8, ranks);
    if (largest.length === 4) return score('Kareta', 64, 6, largest);
    if (largest.length === 3 && second?.length === 2) return score('Full', 48, 5, ranks);
    if (flush) return score('Kolor', 40, 4, ranks);
    if (straight) return score('Strit', 36, 4, ranks);
    if (largest.length === 3) return score('Trójka', 30, 3, largest);
    if (largest.length === 2 && second?.length === 2) {
        return score('Dwie pary', 22, 2, [...largest, ...second]);
    }
    if (largest.length === 2) return score('Para', 12, 2, largest);
    return score('Wysoka karta', 4, 1, [ranks.at(-1)]);
}