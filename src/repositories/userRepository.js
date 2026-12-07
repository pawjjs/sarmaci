const PUBLIC_USER_COLUMNS = 'id, username, email, role, created_at';

export function createUserRepository(db) {
    return {
        getAllUsers() {
            return db.prepare(
                `SELECT ${PUBLIC_USER_COLUMNS} FROM users ORDER BY id ASC`
            ).all();
        },

        getUserById(id) {
            return db.prepare(
                `SELECT ${PUBLIC_USER_COLUMNS} FROM users WHERE id = ?`
            ).get(id);
        },

        getUserByEmail(email) {
            return db.prepare(
                'SELECT * FROM users WHERE email = ?'
            ).get(email);
        },

        getUserByUsername(username) {
            return db.prepare(
                'SELECT * FROM users WHERE username = ?'
            ).get(username);
        },

        createUser({ username, email, passwordHash, role = 'player' }) {
            const result = db.prepare(
                'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)'
            ).run(username, email, passwordHash, role);

            return this.getUserById(result.lastInsertRowid);
        },

        updateUserRole(id, role) {
            db.prepare(
                'UPDATE users SET role = ? WHERE id = ?'
            ).run(role, id);

            return this.getUserById(id);
        },

        deleteUser(id) {
            return db.prepare('DELETE FROM users WHERE id = ?').run(id);
        }
    };
}
