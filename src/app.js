import { createServer } from 'node:http';
import express from 'express';
import cors from 'cors';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';

import roomRoutes from './routes/roomRoutes.js';
import { setupWebSocket } from './websocket.js';

import { initDatabase } from './db/index.js';

import { createDeckRepository } from './repositories/deckRepository.js';
import { createDeckService } from './services/deckService.js';
import { createDeckController } from './controllers/deckController.js';
import { createDeckRoutes } from './routes/deckRoutes.js';

import { createJokerRepository } from './repositories/jokerRepository.js';
import { createJokerRoutes } from './routes/jokerRoutes.js';
import { createJokerController } from './controllers/jokerController.js';
import { createJokerService } from './services/jokerService.js';
import { createGameService } from './services/GameService.js';


import { createUserRepository } from './repositories/userRepository.js';
import { createAuthService } from './services/authService.js';
import { createAuthController } from './controllers/authController.js';
import { createAuthRoutes } from './routes/authRoutes.js';

const db = initDatabase();

const deckRepository = createDeckRepository(db);
const deckService = createDeckService(deckRepository);
const deckController = createDeckController(deckService);
const deckRoutes = createDeckRoutes(deckController);

const jokerRepository = createJokerRepository(db);
const jokerService = createJokerService(jokerRepository);
const jokerController = createJokerController(jokerService);
const jokerRoutes = createJokerRoutes(jokerController);

const userRepository = createUserRepository(db);
const authService = createAuthService(userRepository);
const authController = createAuthController(authService);
const authRoutes = createAuthRoutes(authController);

const app = express();
const swaggerDocument = YAML.load('./src/docs/swagger.yaml');

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/rooms', roomRoutes);
app.use('/api/decks', deckRoutes);
app.use('/api/jokers', jokerRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});

app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') {
        return res.status(400).json({
            error: 'Invalid JSON'
        });
    }

    if (error.errcode === 2067) {
        const message = error.message?.includes('decks.code')
            ? 'Deck code already exists'
            : 'Resource already exists';

        return res.status(409).json({
            error: message
        });
    }

    if (error.statusCode) {
        return res.status(error.statusCode).json({
            error: error.message
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'Internal server error'
    });
});

const PORT = 3000;
const server = createServer(app);

const gameService = createGameService(deckRepository);
setupWebSocket(server, gameService);

server.listen(PORT, () => {
    console.log(`Serwer działa: http://localhost:${PORT}`);
    console.log(`Dokumentacja Swagger: http://localhost:${PORT}/api-docs`);
});
