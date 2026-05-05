import { pool } from "../db/pool.js";

// insert new tenders in table
export const insertTenders = async (tender_details, ) => {
    try{ 
        if (!tender_details?.title || !tender_details?.reference_number) {
            return;
        }

        // insert data in tenders table
        await pool.query(
            `INSERT INTO tenders (
                id,
            
                tender_type,
                source,
            
                tender_id,
                title,
                reference_number,
            
                tender_value,
                start_date,
                end_date,
            
                state,
                product_category,
                published_at
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
            ON CONFLICT (tender_id) DO NOTHING`,
            [
                tender.tender_type,
                tender.source,

                tender.tender_id,
                tender.title,
                tender.reference_number,

                tender.tender_value,
                tender.start_date,
                tender.end_date,

                tender.state,
                tender.product_category,
                tender.published_at
            ],
        );
    }
    catch(err) {
        console.error("Insert failed for tender:", tender.title_id);
        console.error(err.message);          
    }
};

export const insertTenderDetails = async (tender_details) => {
    try {
        
        if (!tender_details?.title || !tender_details?.reference_number) {
            return;
        }
        
        await pool.query(
            `
            INSERT INTO rajasthan_tender_details (
                organisation_chain,
                reference_number,
                tender_id,
                withdrawal_allowed,
                tender_type,
                form_contract,
                category,
                covers,
                general_eval_allowed,
                itemwise_eval_allowed,
                payment_mode,
                multi_currency_boq_allowed,
                multi_currency_fee_allowed,
                two_stage_allowed,

                tender_fee,
                processing_fee,
                fee_payable_to,
                fee_payable_at,
                fee_exemption_allowed,

                emd_amount,
                emd_exemption,
                emd_fee_type,
                emd_percentage,
                emd_payable_to,
                emd_payable_at,

                title,
                work_description,
                nda,
                remarks,
                tender_value,
                product_category,
                sub_category,
                contract_type,
                bid_validity,
                work_period,
                location,
                pincode,
                prebid_meeting_place,
                prebid_meeting_address,
                prebid_meeting_date,
                bid_opening_place,
                nda_allowed,
                preferential_allowed,

                published,
                bid_opening,
                doc_download_sale_start,
                doc_download_sale_end,
                clarification_start,
                clarification_end,
                bid_start,
                bid_end,

                name,
                address,

                detail_url
            )
            VALUES (
                $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
                $11,$12,$13,$14,$15,$16,$17,$18,$19,$20,
                $21,$22,$23,$24,$25,$26,$27,$28,$29,$30,
                $31,$32,$33,$34,$35,$36,$37,$38,$39,$40,
                $41,$42,$43,$44,$45,$46,$47,$48,$49,$50,
                $51,$52,$53,$54
            )
            `,
            [
                tender_details.organisation_chain,
                tender_details.reference_number,
                tender_details.tender_id,
                tender_details.withdrawal_allowed,
                tender_details.tender_type,
                tender_details.form_contract,
                tender_details.category,
                tender_details.covers,
                tender_details.general_eval_allowed,
                tender_details.itemwise_eval_allowed,
                tender_details.payment_mode,
                tender_details.multi_currency_boq_allowed,
                tender_details.multi_currency_fee_allowed,
                tender_details.two_stage_allowed,

                tender_details.tender_fee,
                tender_details.processing_fee,
                tender_details.fee_payable_to,
                tender_details.fee_payable_at,
                tender_details.fee_exemption_allowed,

                tender_details.emd_amount,
                tender_details.emd_exemption,
                tender_details.emd_fee_type,
                tender_details.emd_percentage,
                tender_details.emd_payable_to,
                tender_details.emd_payable_at,

                tender_details.title,
                tender_details.work_description,
                tender_details.nda,
                tender_details.remarks,
                tender_details.tender_value,
                tender_details.product_category,
                tender_details.sub_category,
                tender_details.contract_type,
                tender_details.bid_validity,
                tender_details.work_period,
                tender_details.location,
                tender_details.pincode,
                tender_details.prebid_meeting_place,
                tender_details.prebid_meeting_address,
                tender_details.prebid_meeting_date,
                tender_details.bid_opening_place,
                tender_details.nda_allowed,
                tender_details.preferential_allowed,

                tender_details.published,
                tender_details.bid_opening,
                tender_details.doc_download_sale_start,
                tender_details.doc_download_sale_end,
                tender_details.clarification_start,
                tender_details.clarification_end,
                tender_details.bid_start,
                tender_details.bid_end,

                tender_details.name,
                tender_details.address,
                
                tender.detail_url
            ]
        );
    } 
    catch (err) {
        console.error("Insert failed for tender details for tenderID:", tender_details.tender_id);
        console.error(err.message);
    }
};

// get tenders data
export const getTenders = async (
    page = 1,
    sortBy = "start_date",
    orderBy = "latest"
) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    const validSortFilters = ["start_date", "end_date"];
    const validOrders = ["asc", "desc"];

    const sortFilter = validSortFilters.includes(sortBy)
        ? sortBy
        : "start_date";

    const sortOrder = validOrders.includes(orderBy)
        ? (orderBy === "latest" ? "DESC" : "ASC")
        : "DESC";

    const res = await pool.query(
        `
        SELECT *
        FROM tenders
        ORDER BY ${sortFilter} ${sortOrder}
        LIMIT $1 OFFSET $2
        `,
        [limit, offset]
    );

    const countRes = await pool.query(
        `SELECT COUNT(*) FROM tenders`
    );

    return {
        data: res.rows,
        totalCount: Number(countRes.rows[0].count)
    };
};

// get tender details
export const getTenderDetails = async (id) => {
    try {
        const res = await pool.query(
            `
            SELECT *
            FROM tender_details
            WHERE id = $1
            `,
            [id]
        );

        return res.rows[0];
    } 
    catch (err) {
        return res.status(500).json({ error: err.message });
    }
};