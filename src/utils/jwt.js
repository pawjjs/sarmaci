import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET ?? 'dev-jwt-secret-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '15m';
const JWT_ISSUER = 'sarmaci-api';
const JWT_AUDIENCE = 'sarmaci-client';

export function signAccessToken(user) {
    return jwt.sign(
        { role: user.role },
        JWT_SECRET,
        {
            algorithm: 'HS256',
            subject: String(user.id),
            expiresIn: JWT_EXPIRES_IN,
            issuer: JWT_ISSUER,
            audience: JWT_AUDIENCE
        }
    );
}

export function verifyAccessToken(token) {
    return jwt.verify(token, JWT_SECRET, {
        algorithms: ['HS256'],
        issuer: JWT_ISSUER,
        audience: JWT_AUDIENCE
    });
}
