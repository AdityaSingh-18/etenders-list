import { pool } from "../db/pool.js";
import { insertFilterOptions } from "./filter-options.service.js";

// check if tender_id already exist in db
export const tenderExists = async (tender_id) => {
    try {
        const res = await pool.query(
            `
            SELECT 1
            FROM tenders
            WHERE tender_id = $1
            LIMIT 1
            `,
            [tender_id]
        );

        return res.rowCount > 0;
    } 
    catch (err) {
        console.error(err.message);
        throw err;
    }
};


// insert new tenders in table
export const insertTenders = async (tender_details) => {
    try{ 
        // insert data in tenders table
        const res = await pool.query(
            `INSERT INTO tenders (
                tender_type,
                source,

                title,
                tender_id,
                reference_number,

                tender_value,
                opening_date,
                closing_date,

                state,
                department,
                product_category,
                published_date
            )
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
            ON CONFLICT (tender_id) DO NOTHING
            RETURNING tender_id`,
            [
                tender_details.tender_type,
                tender_details.source,

                tender_details.title,
                tender_details.tender_id,
                tender_details.reference_number,

                tender_details.tender_value,
                tender_details.opening_date,
                tender_details.closing_date,
                
                tender_details.state,
                tender_details.department,
                tender_details.product_category,
                tender_details.published_date
            ],
        );

        await insertFilterOptions(tender_details);
        return true;
    }
    catch(err) {
        console.error(err.message);           
        throw err;
    }
};


export const insertTenderDetails = async (tender_details) => {
    try {        
        await pool.query(
            `
            INSERT INTO tender_details (
                organisation,
                department,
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
                state,
                prebid_meeting_place,
                prebid_meeting_address,
                prebid_meeting_date,
                bid_opening_place,
                nda_allowed,
                preferential_allowed,

                published_date,
                bid_opening,
                doc_download_sale_start,
                doc_download_sale_end,
                clarification_start,
                clarification_end,
                opening_date,
                closing_date,

                name,
                address,

                source,
                detail_url
            )
            VALUES (
                $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
                $11,$12,$13,$14,$15,$16,$17,$18,$19,$20,
                $21,$22,$23,$24,$25,$26,$27,$28,$29,$30,
                $31,$32,$33,$34,$35,$36,$37,$38,$39,$40,
                $41,$42,$43,$44,$45,$46,$47,$48,$49,$50,
                $51,$52,$53,$54,$55,$56,$57
            )
            ON CONFLICT (tender_id) DO NOTHING
            `,
            [
                tender_details.organisation,
                tender_details.department,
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
                tender_details.state,
                tender_details.prebid_meeting_place,
                tender_details.prebid_meeting_address,
                tender_details.prebid_meeting_date,
                tender_details.bid_opening_place,
                tender_details.nda_allowed,
                tender_details.preferential_allowed,

                tender_details.published_date,
                tender_details.bid_opening,
                tender_details.doc_download_sale_start,
                tender_details.doc_download_sale_end,
                tender_details.clarification_start,
                tender_details.clarification_end,
                tender_details.opening_date,
                tender_details.closing_date,

                tender_details.name,
                tender_details.address,
                
                tender_details.source,
                tender_details.detail_url
            ]
        );

        return true;
    }
    catch (err) {
        console.error(err.message);
        throw err;
    }
};


// get tenders data
export const getTenders = async ({
    page = 1,

    q = "",

    sortBy = "opening_date",
    orderBy = "latest",

    state = [],
    department = [],
    category = [],

    minAmount = null,
    maxAmount = null,

    dateType = "",
}) => {

    try{
        const limit = 10;
        const offset = (page - 1) * limit;

        // valid sort fields
        const validSortFields = ["opening_date", "closing_date", "id"];

        let finalSortBy = validSortFields.includes(sortBy)
            ? sortBy
            : "opening_date";

        let finalOrderBy =
            orderBy === "oldest"
                ? "ASC"
                : "DESC";

        const conditions = [];
        const values = [];

        // search query
        if (q.trim()) {
            conditions.push(`(
                tender_id ILIKE $${values.length + 1}
                OR reference_number ILIKE $${values.length + 1}
                OR department ILIKE $${values.length + 1}
                OR state ILIKE $${values.length + 1}
                OR product_category ILIKE $${values.length + 1}
                OR title ILIKE $${values.length + 1}
            )`);

            values.push(`%${q.trim()}%`);
        }

        // state filter
        if (state?.length > 0) {
            conditions.push(`
                TRIM(state) ILIKE ANY($${values.length + 1})
            `);

            values.push(state);
        }

        // department filter
        if (department?.length > 0) {
            conditions.push(`
                TRIM(department) ILIKE ANY($${values.length + 1})
            `);

            values.push(department);
        }

        // category filter
        if (category?.length > 0) {
            conditions.push(`
                TRIM(product_category) ILIKE ANY($${values.length + 1})
            `);

            values.push(category);
        }

        // min amount
        if (minAmount !== null) {
            conditions.push(`
                tender_value::numeric >= $${values.length + 1}
            `);

            values.push(minAmount);
        }

        // max amount
        if (maxAmount !== null) {
            conditions.push(`
                tender_value::numeric <= $${values.length + 1}
            `);

            values.push(maxAmount);
        }

        // quick date filters
        if (dateType === "latest") {
            finalSortBy = "id";
            finalOrderBy = "DESC";
        }

        if (dateType === "opening") {
            conditions.push(`
                opening_date >= CURRENT_DATE
                AND opening_date < CURRENT_DATE + INTERVAL '1 day'
            `);
        }

        if (dateType === "closing") {
            conditions.push(`
                closing_date >= CURRENT_TIMESTAMP
                AND closing_date < CURRENT_DATE + INTERVAL '1 day'
            `);
        }

        const whereClause =
            conditions.length > 0
                ? `WHERE ${conditions.join(" AND ")}`
                : "";

        values.push(limit, offset);

        const resQuery = `
            SELECT *
            FROM tenders
            ${whereClause}
            ORDER BY ${finalSortBy} ${finalOrderBy}
            LIMIT $${values.length - 1}
            OFFSET $${values.length}
        `;

        const countQuery = `
            SELECT COUNT(*)
            FROM tenders
            ${whereClause}
        `;

        const [res, resCount] = await Promise.all([
            pool.query(resQuery, values),

            pool.query(
                countQuery,
                values.slice(0, values.length - 2)
            ),
        ]);

        return {
            data: res.rows,
            totalCount: Number(resCount.rows[0].count),
        };
    }
    catch (err) {
        console.error("Failed to fetch tenders:", err.message);

        throw new Error(
            "Unable to load tenders right now. Please refresh the page or try again later."
        );
    }
};


// get tender details
export const getTenderDetails = async (tender_id) => {
    try {
        const res = await pool.query(
            `
            SELECT *
            FROM tender_details
            WHERE tender_id = $1
            `,
            [tender_id]
        );

        return res.rows[0];
    } 
    catch (err) {
        console.error(err.message);
        throw new Error("Failed to fetch tender details");
    }
};


// tenders info for latest tenders section
export const getLatestTenders = async () => {
    try {
        const res = await pool.query(`
            SELECT *
            FROM tenders
            ORDER BY id DESC
            LIMIT 10
        `);

        return res.rows;
    } 
    catch (err) {
        console.error(err.message);
        throw new Error("Failed to fetch latest tenders");
    }
};


// tenders whose closing date is today
export const getClosingTodayTenders = async () => {
    try {
        const res = await pool.query(`
            SELECT *
            FROM tenders
            WHERE closing_date >= CURRENT_TIMESTAMP
            AND closing_date < CURRENT_DATE + INTERVAL '1 day'
            ORDER BY closing_date ASC
            LIMIT 10
        `);

        return res.rows;
    } 
    catch (err) {
        console.error(err.message);
        throw new Error("Failed to fetch closing today tenders");
    }
};
