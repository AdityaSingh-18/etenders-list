import { pool } from './pool.js';

export const tenderDetailsDB = async () => {
    
    // Tender details table
    await pool.query(`
        CREATE TABLE IF NOT EXISTS tender_details (
            id SERIAL PRIMARY KEY,
            
            organisation TEXT,
            department TEXT,
            reference_number TEXT,
            tender_id TEXT UNIQUE,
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
            state TEXT,
            prebid_meeting_place TEXT,
            prebid_meeting_address TEXT,
            prebid_meeting_date TIMESTAMP,
            bid_opening_place TEXT,
            nda_allowed BOOLEAN,
            preferential_allowed BOOLEAN,

            published_date TIMESTAMP,
            bid_opening TIMESTAMP,
            doc_download_sale_start TIMESTAMP,
            doc_download_sale_end TIMESTAMP,
            clarification_start TIMESTAMP,
            clarification_end TIMESTAMP,
            opening_date TIMESTAMP,
            closing_date TIMESTAMP,
            
            name TEXT,
            address TEXT,

            source TEXT,
            detail_url TEXT,

            CONSTRAINT fk_tender_id
            FOREIGN KEY (tender_id)
            REFERENCES tenders(tender_id)
            ON DELETE CASCADE
        )
    `);
}