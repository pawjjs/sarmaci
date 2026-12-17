import { randomInt } from 'node:crypto';
import { evaluateHand } from './HandEvaluator.js';
import { applyJokers } from '../jokers/jokerEffects.js';

const ranks = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const suits = ['SPA', 'HRT', 'DIA', 'CLB'];

function validateSelection(round, cardIds) {
    if (!Array.isArray(cardIds) || cardIds.length < 1 || cardIds.length > 5) {
        return 'Zaznacz od 1 do 5 kart.';
    }

    if (new Set(cardIds).size !== cardIds.length ||
        cardIds.some(id => !round.hand.some(card => card.id === id))) {
        return 'Wybierz różne karty ze swojej ręki.';
    }

    return null;
}

function replaceCards(round, cardIds) {
    const selectedIds = new Set(cardIds);
    round.hand = round.hand.filter(card => !selectedIds.has(card.id));
    round.hand.push(...round.drawPile.splice(0, cardIds.length));
}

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
                jokers: ['triboulet', 'arrow_head', 'smiley_face'], // TU !!!!!!!!!!!!
                hand: drawPile.splice(0, 8),
                drawPile,
                discardsLeft: 3,
                playsLeft: 4,
                score: 0,
                lastPlay: null,
                bestPlay: null,
                finishReason: null
            };
        },

        discard(round, cardIds) {
            if (round.finishReason) return 'Runda jest już zakończona.';
            if (round.discardsLeft === 0) return 'Nie masz już wymian.';
            const error = validateSelection(round, cardIds);
            if (error) return error;

            replaceCards(round, cardIds);
            round.discardsLeft--;
            return null;
        },

        play(round, cardIds) {
            if (round.finishReason) return 'Runda jest już zakończona.';
            const error = validateSelection(round, cardIds);
            if (error) return error;

            const hand = evaluateHand(round.hand.filter(card => cardIds.includes(card.id)));
            round.lastPlay = applyJokers(hand, round.jokers);
            round.score += round.lastPlay.points;
            round.playsLeft--;

            if (!round.bestPlay || round.lastPlay.points > round.bestPlay.points) {
                round.bestPlay = round.lastPlay;
            }

            if (round.playsLeft === 0) {
                round.finishReason = 'plays';
            } else {
                replaceCards(round, cardIds);
            }

            return null;
        }
    };
}