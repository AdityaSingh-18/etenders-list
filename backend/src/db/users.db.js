import { pool } from './pool.js';

export const tendersDB = async () => {
    
    // Users table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            
            name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            contact TEXT UNIQUE,

            gender TEXT,
            category TEXT,

            profile_image TEXT,
            status VARCHAR(20) NOT NULL DEFAULT 'Active'
                CHECK (status IN ('Active', 'Inactive')),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);
};