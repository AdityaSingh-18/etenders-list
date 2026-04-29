import { pool } from './pool.js';

export const database = async () => {
    
    // GeM tenders table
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
    
    // Central tenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS central_tenders (
            id SERIAL PRIMARY KEY,
            
            title TEXT UNIQUE,
            reference_number TEXT,

            start_date TIMESTAMP,
            end_date TIMESTAMP
        )
    `);
    
    // Rajasthan tenders table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS rajasthan_tenders (
            id SERIAL PRIMARY KEY,
            
            title TEXT UNIQUE,
            reference_number TEXT,

            start_date TIMESTAMP,
            end_date TIMESTAMP
        )
    `);

    // Rajasthan tender details
    await pool.query(`
        CREATE TABLE IF NOT EXISTS rajasthan_tender_details (
            id SERIAL PRIMARY KEY,
            
            organisation_chain TEXT,
            reference_number TEXT,
            tender_id TEXT,
            withdrawal_allowed BOOLEAN,
            tender_type TEXT,
            form_contract TEXT,
            category TEXT,
            covers INTEGER,
            general_eval_allowed BOOLEAN,
            itemwise_eval_allowed BOOLEAN,
            payment_mode TEXT,
            multi_currency_boq_allowed BOOLEAN,
            multi_currency_fee_allowed BOOLEAN,
            two_stage_allowed BOOLEAN,

            tender_fee NUMERIC,
            processing_fee NUMERIC,
            fee_payable_to TEXT,
            fee_payable_at TEXT,
            fee_exemption_allowed BOOLEAN,

            emd_amount NUMERIC,
            emd_exemption BOOLEAN,
            emd_fee_type TEXT,
            emd_percentage NUMERIC,
            emd_payable_to TEXT,
            emd_payable_at TEXT,

            title TEXT,
            work_description TEXT,
            nda TEXT,
            remarks TEXT,
            tender_value NUMERIC,
            product_category TEXT,
            sub_category TEXT,
            contract_type TEXT,
            bid_validity INTEGER,
            work_period INTEGER,
            location TEXT,
            pincode TEXT,
            prebid_meeting_place TEXT,
            prebid_meeting_address TEXT,
            prebid_meeting_date TIMESTAMP,
            bid_opening_place TEXT,
            nda_allowed BOOLEAN,
            preferential_allowed BOOLEAN,

            published TIMESTAMP,
            bid_opening TIMESTAMP,
            doc_download_sale_start TIMESTAMP,
            doc_download_sale_end TIMESTAMP,
            clarification_start TIMESTAMP,
            clarification_end TIMESTAMP,
            bid_start TIMESTAMP,
            bid_end TIMESTAMP,
            
            name TEXT,
            address TEXT
        )
    `);
}