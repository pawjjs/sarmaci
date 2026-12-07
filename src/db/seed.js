import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const SEEDS_DIR = fileURLToPath(new URL('../../db/seeds', import.meta.url));

export function seedDatabase(db, seedsDir = SEEDS_DIR) {
    const seeds = readdirSync(seedsDir)
        .filter(file => file.endsWith('.sql'))
        .sort();

    for (const seedFile of seeds) {
        const sql = readFileSync(join(seedsDir, seedFile), 'utf8');
        db.exec(sql);
    }
}
