const ALLOWED_SORT_COLUMNS = {
    id: 'id',
    code: 'code',
    name: 'name'
};

export function createDeckRepository(db) {
    return {
        getAllDecks({ search, sortBy = 'id', order = 'asc' } = {}) {
            const conditions = [];
            const params = [];

            if (search) {
                conditions.push('(name LIKE ? OR code LIKE ? OR description LIKE ?)');
                const pattern = `%${search}%`;
                params.push(pattern, pattern, pattern);
            }

            const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
            const sortColumn = ALLOWED_SORT_COLUMNS[sortBy] ?? 'id';
            const sortOrder = String(order).toLowerCase() === 'desc' ? 'DESC' : 'ASC';

            return db.prepare(
                `SELECT * FROM decks ${whereClause} ORDER BY ${sortColumn} ${sortOrder}`
            ).all(...params);
        },

        getDeckById(id) {
            return db.prepare('SELECT * FROM decks WHERE id = ?').get(id);
        },

        getDeckByCode(code) {
            return db.prepare('SELECT * FROM decks WHERE code = ?').get(code);
        },

        createDeck(deck) {
            const result = db.prepare(
                'INSERT INTO decks (code, name, description) VALUES (?, ?, ?)'
            ).run(deck.code, deck.name, deck.description);

            return this.getDeckById(result.lastInsertRowid);
        },

        updateDeck(id, deck) {
            db.prepare(
                'UPDATE decks SET code = ?, name = ?, description = ? WHERE id = ?'
            ).run(deck.code, deck.name, deck.description, id);

            return this.getDeckById(id);
        },

        deleteDeck(id) {
            return db.prepare('DELETE FROM decks WHERE id = ?').run(id);
        }
    };
}
