import { pool } from './pool.js';

export const tendersDB = async () => {
    
    // Admins table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS admins (
            id SERIAL PRIMARY KEY,
            
            name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            contact TEXT UNIQUE,

            gender TEXT,

            profile_image TEXT,
            status VARCHAR(20) NOT NULL DEFAULT 'Active'
                CHECK (status IN ('Active', 'Inactive')),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);
};