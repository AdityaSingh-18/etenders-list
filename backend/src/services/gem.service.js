import { pool } from "../db/pool.js";

export const insertGemTenders = async (tender) => {
    if (!tender?.bid_number) {
        throw new Error("Invalid tender");
    }

    // insert data in gem table
    const res = await pool.query(
        `INSERT INTO gem_tenders (
            bid_number,
            ra_number,

            title,
            quantity,

            start_date,
            end_date,

            ministry_name,
            department_name,

            bid_pdf,
            ra_pdf
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
        ON CONFLICT (bid_number) DO NOTHING`,
        [
            tender.bid_number,
            tender.ra_number,

            tender.title,
            tender.quantity,

            tender.start_date,
            tender.end_date,

            tender.ministry_name,
            tender.department_name,

            tender.bid_pdf,
            tender.ra_pdf,
        ],
    );

    return res.rowCount > 0;
};
