import { randomInt } from 'node:crypto';

const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const suits = ['SPA', 'HRT', 'DIA', 'CLB'];

export function createGameService(deckRepository) {
    return {
        startRound() {
            const deck = deckRepository.getDeckByCode('basic');
            if (!deck) return null;

            const drawPile = suits.flatMap(suit =>
                ranks.map(rank => ({ id: `${rank}-${suit}`, rank, suit }))
            );

            for (let i = drawPile.length - 1; i > 0; i--) {
                const j = randomInt(i + 1);
                [drawPile[i], drawPile[j]] = [drawPile[j], drawPile[i]];
            }

            return {
                deckName: deck.name,
                hand: drawPile.splice(0, 8),
                drawPile,
                discardsLeft: 3
            };
        },

        discard(round, cardIds) {
            if (round.discardsLeft === 0) return 'Nie masz już wymian.';
            if (!Array.isArray(cardIds) || cardIds.length < 1 || cardIds.length > 5) {
                return 'Zaznacz od 1 do 5 kart.';
            }

            const selectedIds = new Set(cardIds);
            if (selectedIds.size !== cardIds.length ||
                cardIds.some(id => !round.hand.some(card => card.id === id))) {
                return 'Wybierz różne karty ze swojej ręki.';
            }

            round.hand = round.hand.filter(card => !selectedIds.has(card.id));
            round.hand.push(...round.drawPile.splice(0, cardIds.length));
            round.discardsLeft--;
            return null;
        }
    };
}