import { pool } from './pool.js';

export const database = async () => {
    
    // GeM table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS gem_tenders (
            id SERIAL PRIMARY KEY,
            
            bid_number TEXT UNIQUE,
            ra_number TEXT,

            title TEXT,
            quantity TEXT,

            start_date TIMESTAMP,
            end_date TIMESTAMP,

            ministry_name TEXT,
            department_name TEXT,

            bid_pdf TEXT,
            ra_pdf TEXT
        )    
    `);

    // Etenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS etenders_tenders (
            id SERIAL PRIMARY KEY,
            
            title TEXT UNIQUE,
            reference_number TEXT,

            start_date TIMESTAMP,
            end_date TIMESTAMP
        )    
    `);
            
    // Eproc table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS eproc_tenders (
            id SERIAL PRIMARY KEY,
            
            title TEXT UNIQUE,
            reference_number TEXT,

            start_date TIMESTAMP,
            end_date TIMESTAMP
        )    
    `);
}