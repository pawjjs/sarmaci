import { createDeckRepository } from './deckRepository.js';
import { createUserRepository } from './userRepository.js';
import { createJokerRepository } from './jokerRepository.js';
import { createRoomRepository } from './roomRepository.js';
import { createGameRepository } from './gameRepository.js';

export {
    createDeckRepository,
    createUserRepository,
    createJokerRepository,
    createRoomRepository,
    createGameRepository
};

export function createRepositories(db) {
    return {
        decks: createDeckRepository(db),
        users: createUserRepository(db),
        jokers: createJokerRepository(db),
        rooms: createRoomRepository(db),
        games: createGameRepository(db)
    };
}
