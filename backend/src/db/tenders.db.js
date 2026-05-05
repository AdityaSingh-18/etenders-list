import { pool } from './pool.js';

export const tenders = async () => {
    
    // Tenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS tenders (
            id SERIAL PRIMARY KEY,
            
            tender_type TEXT,
            source TEXT,
            
            tender_id TEXT UNIQUE,
            title TEXT,
            reference_number TEXT,
            
            tender_value NUMERIC,
            start_date TIMESTAMP,
            end_date TIMESTAMP,
            
            product_category TEXT,
            published_at TIMESTAMP
        )
    `);
}