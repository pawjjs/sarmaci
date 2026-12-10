import { hashPassword, verifyPassword } from '../utils/password.js';
import { signAccessToken } from '../utils/jwt.js';

const USERNAME_REGEX = /^[a-zA-Z0-9_-]{3,20}$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DUMMY_HASH = await hashPassword('nieistotne-haslo');

function createHttpError(message, statusCode) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

function toPublicUser(user) {
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.created_at
    };
}

export function createAuthService(userRepository) {
    function validateRegistrationData(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw createHttpError('Treść żądania musi być obiektem JSON', 400);
        }

        if (typeof data.username !== 'string' || !USERNAME_REGEX.test(data.username.trim())) {
            throw createHttpError(
                'Nazwa użytkownika musi mieć 3–20 znaków (litery, cyfry, _ lub -)',
                400
            );
        }

        if (typeof data.email !== 'string' || !EMAIL_REGEX.test(data.email.trim())) {
            throw createHttpError('Niepoprawny format adresu e-mail', 400);
        }

        if (typeof data.password !== 'string') {
            throw createHttpError('Hasło musi być tekstem', 400);
        }

        if (data.password.length < 8 || data.password.length > 128) {
            throw createHttpError('Hasło musi mieć od 8 do 128 znaków', 400);
        }

        return {
            username: data.username.trim(),
            email: data.email.trim().toLowerCase(),
            password: data.password
        };
    }

    function validateLoginData(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            throw createHttpError('Treść żądania musi być obiektem JSON', 400);
        }

        if (typeof data.email !== 'string' || !data.email.trim()) {
            throw createHttpError('Adres e-mail jest wymagany', 400);
        }

        if (typeof data.password !== 'string' || !data.password) {
            throw createHttpError('Hasło jest wymagane', 400);
        }

        return {
            email: data.email.trim().toLowerCase(),
            password: data.password
        };
    }

    return {
        async register(data) {
            const { username, email, password } = validateRegistrationData(data);

            if (userRepository.getUserByEmail(email)) {
                throw createHttpError('Konto z tym adresem e-mail już istnieje', 409);
            }

            if (userRepository.getUserByUsername(username)) {
                throw createHttpError('Ta nazwa użytkownika jest już zajęta', 409);
            }

            const passwordHash = await hashPassword(password);

            const user = userRepository.createUser({
                username,
                email,
                passwordHash
            });

            return toPublicUser(user);
        },

        async login(data) {
            const { email, password } = validateLoginData(data);

            const user = userRepository.getUserByEmail(email);

            const valid = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH);

            if (!user || !valid) {
                throw createHttpError('Nieprawidłowy e-mail lub hasło', 401);
            }

            const accessToken = signAccessToken(user);

            return {
                user: toPublicUser(user),
                accessToken
            };
        },

        getCurrentUser(userId) {
            const user = userRepository.getUserById(userId);

            if (!user) {
                throw createHttpError('Użytkownik nie istnieje', 401);
            }

            return toPublicUser(user);
        }
    };
}
