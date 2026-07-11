import dotenv from 'dotenv'
dotenv.config()

export const PORT = process.env.PORT || 3000;
export const MASTER_KEY = Buffer.from(process.env.MASTER_KEY_HEX, 'hex');
export const API_KEY = process.env.API_KEY;

if(MASTER_KEY.length !== 32){
    throw new Error('Unauthorized: MASTER_KEY must be 32 bytes long for AES-256-GCM encryption');
}