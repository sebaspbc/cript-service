import express from 'express';
import fs from 'fs';
import path from 'path';
import { auth } from './middlewares/auth.js';
import { MASTER_KEY } from '../config/env.js';
import { decryptRequest } from './middlewares/decryptRequest.js';
import { getGameDetailsHandler } from '../lambdas/getGameDetails.js';
import { encrypt } from '../crypto/aesGcm.js';

const app = express();
app.use(express.json());

function writeLog(entry) {
    const logDir = path.resolve(process.cwd(), 'logs');
    const logFile = path.join(logDir, 'requests.log');
    const line = `${new Date().toISOString()} ${JSON.stringify(entry)}\n`;
    fs.appendFileSync(logFile, line, 'utf8');
}

app.post('/gateway/game-details', auth, decryptRequest, async (req, res) => {
    try {
        const result = await getGameDetailsHandler(req.decryptedBody);
        const encryptedResult = encrypt(result, MASTER_KEY);
        writeLog({
            event: 'game-details-request',
            requestBody: req.decryptedBody,
            response: {
                appId: result.appId,
                name: result.name,
                price: result.price,
                releaseDate: result.releaseDate,
                developers: result.developers,
                genres: result.genres
            },
            responseKeys: Object.keys(encryptedResult),
            status: 200
        });
        res.status(200).json(encryptedResult);
    } catch (err) {
        writeLog({
            event: 'game-details-error',
            error: err.message,
            status: 500
        });
        res.status(500).json({ error: err.message });
    }
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

export default app;