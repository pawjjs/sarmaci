import { verifyAccessToken } from '../utils/jwt.js';

export function requireAuth(req, res, next) {
    const authorization = req.get('Authorization');

    if (!authorization?.startsWith('Bearer ')) {
        return res.status(401).json({
            error: 'Brak autoryzacji. Zaloguj się, aby uzyskać dostęp.'
        });
    }

    const token = authorization.slice(7);

    try {
        const payload = verifyAccessToken(token);
        req.user = {
            id: Number(payload.sub),
            role: payload.role
        };
        next();
    } catch {
        return res.status(401).json({
            error: 'Nieprawidłowy lub wygasły token.'
        });
    }
}

export function requireRole(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                error: 'Forbidden'
            });
        }

        next();
    };
}
