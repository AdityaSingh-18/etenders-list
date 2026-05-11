import { pool } from './pool.js';

export const tendersDB = async () => {
    
    // Tenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS tenders (
            id SERIAL PRIMARY KEY,
            
            tender_type TEXT,
            source TEXT,

            title TEXT,
            tender_id TEXT UNIQUE,
            reference_number TEXT,

            tender_value NUMERIC,
            opening_date TIMESTAMP,
            closing_date TIMESTAMP,
            
            state TEXT,
            department TEXT,
            product_category TEXT,
            published_date TIMESTAMP
        );

        CREATE INDEX IF NOT EXISTS idx_tenders_state
        ON tenders(state);

        CREATE INDEX IF NOT EXISTS idx_tenders_department
        ON tenders(department);

        CREATE INDEX IF NOT EXISTS idx_tenders_product_category
        ON tenders(product_category);

        CREATE INDEX IF NOT EXISTS idx_tenders_published_date
        ON tenders(published_date);

        CREATE INDEX IF NOT EXISTS idx_tenders_opening_date
        ON tenders(opening_date);

        CREATE INDEX IF NOT EXISTS idx_tenders_closing_date
        ON tenders(closing_date);
    `);
};