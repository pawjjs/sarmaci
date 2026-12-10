import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);

const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1 };
const KEY_LENGTH = 64;

export async function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    const derivedKey = await scrypt(password, salt, KEY_LENGTH, SCRYPT_PARAMS);
    const params = `N=${SCRYPT_PARAMS.N},r=${SCRYPT_PARAMS.r},p=${SCRYPT_PARAMS.p}`;

    return `$scrypt$${params}$${salt}$${derivedKey.toString('hex')}`;
}

export async function verifyPassword(password, storedHash) {
    const parts = storedHash.split('$');
    if (parts.length !== 5 || parts[1] !== 'scrypt') {
        return false;
    }

    const [, , rawParams, salt, hashHex] = parts;
    const params = Object.fromEntries(
        rawParams.split(',').map(entry => {
            const [key, value] = entry.split('=');
            return [key, Number(value)];
        })
    );

    const keyBuffer = Buffer.from(hashHex, 'hex');
    const derivedBuffer = await scrypt(password, salt, keyBuffer.length, {
        N: params.N,
        r: params.r,
        p: params.p
    });

    if (keyBuffer.length !== derivedBuffer.length) {
        return false;
    }

    return timingSafeEqual(keyBuffer, derivedBuffer);
}
