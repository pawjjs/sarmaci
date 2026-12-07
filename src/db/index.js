import { openDatabase } from './database.js';
import { migrateDatabase } from './migrate.js';
import { seedDatabase } from './seed.js';

export { openDatabase, migrateDatabase, seedDatabase };

export function initDatabase(path, { seed = true } = {}) {
    const db = openDatabase(path);
    migrateDatabase(db);

    if (seed) {
        seedDatabase(db);
    }

    return db;
}
