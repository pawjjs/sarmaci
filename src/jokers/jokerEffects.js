const faceCards = ['J', 'Q', 'K'];

export const jokerEffects = {

triboulet: (score, play) => {
    for (const card of play.scoringCards) {
        if (card.rank === 'K'|| card.rank === 'Q') {
            score.mult *= 2;
        }
    }
},

arrow_head: (score, play) => {
    for (const card of play.scoringCards) {
        if (card.suit === 'SPA') {
        score.chips += 50;
        }
    }
},

smiley_face: (score, play) => {
    for (const card of play.scoringCards) {
        if (faceCards.includes(card.rank)) {
            score.mult += 5;
        }
    }
}

};


export function applyJokers(play, jokerCodes) {

const score = { chips: play.chips, mult: play.mult };

for (const code of jokerCodes) {
    const effect = jokerEffects[code];
    if (effect) {
        effect(score, play);
    }
}

  return { ...play, chips: score.chips, mult: score.mult, points: score.chips * score.mult };
}