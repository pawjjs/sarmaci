const ALLOWED_SORT_COLUMNS = {
    id: 'id',
    score: 'score',
    ante: 'ante',
    startedAt: 'started_at'
};

export function createGameRepository(db) {
    return {
        getAllGames({ userId, roomCode, status, sortBy = 'startedAt', order = 'desc', limit } = {}) {
            const conditions = [];
            const params = [];

            if (userId !== undefined) {
                conditions.push('user_id = ?');
                params.push(userId);
            }

            if (roomCode) {
                conditions.push('room_code = ?');
                params.push(roomCode);
            }

            if (status) {
                conditions.push('status = ?');
                params.push(status);
            }

            const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
            const sortColumn = ALLOWED_SORT_COLUMNS[sortBy] ?? 'started_at';
            const sortOrder = String(order).toLowerCase() === 'asc' ? 'ASC' : 'DESC';
            const limitClause = Number.isInteger(limit) && limit > 0 ? 'LIMIT ?' : '';

            if (limitClause) {
                params.push(limit);
            }

            return db.prepare(
                `SELECT * FROM games ${whereClause} ORDER BY ${sortColumn} ${sortOrder} ${limitClause}`
            ).all(...params);
        },

        getGameById(id) {
            return db.prepare('SELECT * FROM games WHERE id = ?').get(id);
        },

        createGame({
            roomCode = null,
            userId = null,
            deckId,
            targetScore = 300,
            money = 4,
            handsLeft = 4,
            discardsLeft = 3
        }) {
            const result = db.prepare(`
                INSERT INTO games (room_code, user_id, deck_id, target_score, money, hands_left, discards_left)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `).run(roomCode, userId, deckId, targetScore, money, handsLeft, discardsLeft);

            return this.getGameById(result.lastInsertRowid);
        },

        updateGameState(id, state) {
            db.prepare(`
                UPDATE games
                SET status = ?, ante = ?, round = ?, score = ?, target_score = ?, money = ?, hands_left = ?, discards_left = ?
                WHERE id = ?
            `).run(
                state.status,
                state.ante,
                state.round,
                state.score,
                state.targetScore,
                state.money,
                state.handsLeft,
                state.discardsLeft,
                id
            );

            return this.getGameById(id);
        },

        finishGame(id, status) {
            db.prepare(
                'UPDATE games SET status = ?, finished_at = CURRENT_TIMESTAMP WHERE id = ?'
            ).run(status, id);

            return this.getGameById(id);
        },

        deleteGame(id) {
            return db.prepare('DELETE FROM games WHERE id = ?').run(id);
        },

        addJokerToGame(gameId, jokerId, position) {
            const result = db.prepare(
                'INSERT INTO game_jokers (game_id, joker_id, position) VALUES (?, ?, ?)'
            ).run(gameId, jokerId, position);

            return db.prepare('SELECT * FROM game_jokers WHERE id = ?').get(result.lastInsertRowid);
        },

        getGameJokers(gameId) {
            return db.prepare(`
                SELECT
                    gj.id,
                    gj.position,
                    gj.acquired_at,
                    j.id AS joker_id,
                    j.code,
                    j.name,
                    j.description,
                    j.rarity,
                    j.effect_type,
                    j.effect_value,
                    j.price
                FROM game_jokers gj
                JOIN jokers j ON j.id = gj.joker_id
                WHERE gj.game_id = ?
                ORDER BY gj.position ASC
            `).all(gameId);
        },

        removeJokerFromGame(gameId, position) {
            return db.prepare(
                'DELETE FROM game_jokers WHERE game_id = ? AND position = ?'
            ).run(gameId, position);
        },

        addGameRound({ gameId, ante, roundNumber, handType, cardsPlayed, chips, mult, pointsScored }) {
            const cardsJson = JSON.stringify(cardsPlayed);

            const result = db.prepare(`
                INSERT INTO game_rounds (game_id, ante, round_number, hand_type, cards_played, chips, mult, points_scored)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `).run(gameId, ante, roundNumber, handType, cardsJson, chips, mult, pointsScored);

            const row = db.prepare('SELECT * FROM game_rounds WHERE id = ?').get(result.lastInsertRowid);
            return {
                ...row,
                cards_played: JSON.parse(row.cards_played)
            };
        },

        getGameRounds(gameId) {
            const rows = db.prepare(
                'SELECT * FROM game_rounds WHERE game_id = ? ORDER BY id ASC'
            ).all(gameId);

            return rows.map(row => ({
                ...row,
                cards_played: JSON.parse(row.cards_played)
            }));
        }
    };
}
