import crypto from 'crypto';
import { cryptoConstants } from '../enum/crypto.enum.js';

/**
 * Encrypts a payload using AES-256-GCM
 * @param {Buffer} payload - The data to encrypt
 * @param {Buffer} key - The encryption key
 * @returns {Object} - The encrypted data and authentication tag
 */

export function encrypt(payload, key){
    const iv = crypto.randomBytes(cryptoConstants.IV);
    const cipher = crypto.createCipheriv(cryptoConstants.ALGORITHM, key, iv);

    const plaintext = JSON.stringify(payload);
    const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    return {
        iv: iv.toString('base64'),
        ciphertext: encrypted.toString('base64'),
        authTag: authTag.toString('base64')
    };
}

/**
 * Decrypts data encrypted with AES-256-GCM
 * @param {Object} data - The encrypted data, IV, and authentication tag
 * @param {Buffer} key - The decryption key
 * @returns {Object} - The decrypted payload
 */

export function decrypt(data, key){
    const {iv, ciphertext, authTag} = data;

    const decipher = crypto.createDecipheriv(cryptoConstants.ALGORITHM, key, Buffer.from(iv, 'base64'));
    decipher.setAuthTag(Buffer.from(authTag, 'base64'));

    const decrypted = Buffer.concat([decipher.update(Buffer.from(ciphertext, 'base64')), decipher.final()]);

    return JSON.parse(decrypted.toString('utf8'));
}