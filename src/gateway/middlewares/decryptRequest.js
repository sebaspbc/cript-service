import { decrypt } from '../../crypto/aesGcm.js';
import { MASTER_KEY } from '../../config/env.js';

export function decryptRequest(req, res, next) {
    try {
        const body = req.body || {};

        if (body.appId && !body.iv && !body.ciphertext && !body.authTag) {
            req.decryptedBody = { appId: body.appId };
            return next();
        }

        const { iv, ciphertext, authTag } = body;

        if (!iv || !ciphertext || !authTag) {
            return res.status(400).json({ error: 'Bad Request: Missing required fields for decryption' });
        }

        req.decryptedBody = decrypt({ iv, ciphertext, authTag }, MASTER_KEY);
        next();
    } catch (error) {
        return res.status(400).json({ error: 'Bad Request: Decryption failed' });
    }
}