import { encrypt, decrypt } from '../src/crypto/aesGcm.js';
import { MASTER_KEY, API_KEY, PORT } from '../src/config/env.js';

async function main() {
    const payload = { appId: 3065800 };

    const encryptedPayload = encrypt(payload, MASTER_KEY);

    const reponse = await fetch(`http://localhost:${PORT}/gateway/game-details`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': API_KEY
        },
        body: JSON.stringify(encryptedPayload)
    });

    const data = await reponse.json();

    if (!reponse.ok) {
        console.error('Error:', data);
        return;
    }

    const decrypted = decrypt(data, MASTER_KEY);
    console.log('Decrypted response:', decrypted);
}

main()