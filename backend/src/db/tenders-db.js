import { pool } from './pool.js';

export const database = async () => {
    
    // Tenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS tenders (
            id SERIAL PRIMARY KEY,
            
            tender_type TEXT,
            source TEXT,

            tender_id TEXT,
            title TEXT,
            reference_number TEXT UNIQUE,
            
            tender_value NUMERIC,
            start_date TIMESTAMP,
            end_date TIMESTAMP,

            pincode TEXT,
            product_category TEXT,
            published_at TIMESTAMP
        )
    `);
}