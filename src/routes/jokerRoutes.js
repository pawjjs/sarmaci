import express from 'express';

export function createJokerRoutes(jokerController) {
    const router = express.Router();
    
    router.get('/', jokerController.getAll);
    router.get('/:id', jokerController.getById);

    return router;
}