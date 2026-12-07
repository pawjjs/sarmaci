const ALLOWED_SORT_COLUMNS = {
    id: 'id',
    name: 'name',
    price: 'price',
    rarity: 'rarity',
    effectValue: 'effect_value'
};

export function createJokerRepository(db) {
    return {
        getAllJokers({ rarity, effectType, maxPrice, search, sortBy = 'id', order = 'asc' } = {}) {
            const conditions = [];
            const params = [];

            if (rarity) {
                conditions.push('rarity = ?');
                params.push(rarity);
            }

            if (effectType) {
                conditions.push('effect_type = ?');
                params.push(effectType);
            }

            if (maxPrice !== undefined) {
                conditions.push('price <= ?');
                params.push(maxPrice);
            }

            if (search) {
                conditions.push('(name LIKE ? OR description LIKE ?)');
                const pattern = `%${search}%`;
                params.push(pattern, pattern);
            }

            const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
            const sortColumn = ALLOWED_SORT_COLUMNS[sortBy] ?? 'id';
            const sortOrder = String(order).toLowerCase() === 'desc' ? 'DESC' : 'ASC';

            return db.prepare(
                `SELECT * FROM jokers ${whereClause} ORDER BY ${sortColumn} ${sortOrder}`
            ).all(...params);
        },

        getJokerById(id) {
            return db.prepare('SELECT * FROM jokers WHERE id = ?').get(id);
        },

        getJokerByCode(code) {
            return db.prepare('SELECT * FROM jokers WHERE code = ?').get(code);
        },

        createJoker(joker) {
            const result = db.prepare(`
                INSERT INTO jokers (code, name, description, rarity, effect_type, effect_value, price)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `).run(
                joker.code,
                joker.name,
                joker.description,
                joker.rarity,
                joker.effectType,
                joker.effectValue,
                joker.price
            );

            return this.getJokerById(result.lastInsertRowid);
        },

        updateJoker(id, joker) {
            db.prepare(`
                UPDATE jokers
                SET code = ?, name = ?, description = ?, rarity = ?, effect_type = ?, effect_value = ?, price = ?
                WHERE id = ?
            `).run(
                joker.code,
                joker.name,
                joker.description,
                joker.rarity,
                joker.effectType,
                joker.effectValue,
                joker.price,
                id
            );

            return this.getJokerById(id);
        },

        deleteJoker(id) {
            return db.prepare('DELETE FROM jokers WHERE id = ?').run(id);
        }
    };
}
