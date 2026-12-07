export function createRoomRepository(db) {
    return {
        getAllRooms({ status } = {}) {
            const conditions = [];
            const params = [];

            if (status) {
                conditions.push('r.status = ?');
                params.push(status);
            }

            const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

            return db.prepare(`
                SELECT
                    r.code,
                    r.status,
                    r.max_players,
                    r.deck_id,
                    r.created_at,
                    COUNT(rp.id) AS players_count
                FROM rooms r
                LEFT JOIN room_players rp ON rp.room_code = r.code
                ${whereClause}
                GROUP BY r.code
                ORDER BY r.created_at DESC
            `).all(...params);
        },

        getRoomByCode(code) {
            const room = db.prepare('SELECT * FROM rooms WHERE code = ?').get(code);
            if (!room) {
                return null;
            }

            return {
                ...room,
                players: this.getPlayersByRoom(code)
            };
        },

        createRoom({ code, maxPlayers = 2, deckId = null }) {
            db.prepare(
                'INSERT INTO rooms (code, max_players, deck_id) VALUES (?, ?, ?)'
            ).run(code, maxPlayers, deckId);

            return this.getRoomByCode(code);
        },

        updateRoomStatus(code, status) {
            db.prepare('UPDATE rooms SET status = ? WHERE code = ?').run(status, code);
            return this.getRoomByCode(code);
        },

        deleteRoom(code) {
            return db.prepare('DELETE FROM rooms WHERE code = ?').run(code);
        },

        getPlayersByRoom(roomCode) {
            return db.prepare(
                'SELECT * FROM room_players WHERE room_code = ? ORDER BY slot ASC'
            ).all(roomCode);
        },

        getPlayerById(roomCode, playerId) {
            return db.prepare(
                'SELECT * FROM room_players WHERE room_code = ? AND id = ?'
            ).get(roomCode, playerId);
        },

        addPlayer({ id, roomCode, userId = null, nickname, slot }) {
            db.prepare(`
                INSERT INTO room_players (id, room_code, user_id, nickname, slot)
                VALUES (?, ?, ?, ?, ?)
            `).run(id, roomCode, userId, nickname, slot);

            return this.getPlayerById(roomCode, id);
        },

        setPlayerReady(roomCode, playerId, isReady) {
            db.prepare(
                'UPDATE room_players SET is_ready = ? WHERE room_code = ? AND id = ?'
            ).run(isReady ? 1 : 0, roomCode, playerId);

            return this.getPlayerById(roomCode, playerId);
        },

        removePlayer(roomCode, playerId) {
            return db.prepare(
                'DELETE FROM room_players WHERE room_code = ? AND id = ?'
            ).run(roomCode, playerId);
        }
    };
}
