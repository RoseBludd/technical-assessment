import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pool = new Pool ({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME || 'taskdb',
    user: process.env.DB_USER || 'developer',
    password: process.env.DB_PASSWORD || 'localdev' ,
});

pool.on ('error', (err) =>{
    console.error('Unexpected database error:', err);
    process.exit(-1);
});

export default pool;
