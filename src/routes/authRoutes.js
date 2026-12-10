import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';

export function createAuthRoutes(authController) {
    const router = express.Router();

    router.post('/register', authController.register);
    router.post('/login', authController.login);
    router.get('/me', requireAuth, authController.me);

    return router;
}
