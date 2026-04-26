import { pool } from "../db/pool.js";
import { scrapeGemTenders } from "../scrapers/gem.scraper.js";

// insert new tenders in table
export const insertGemTenders = async () => {
    const tenders = await scrapeGemTenders();

    for (const tender of tenders) {
        if (!tender?.bid_number) {
            throw new Error("Invalid tender", tender);
        }
        
        try{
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
        }
        catch (err) {
            console.error("Insert failed:", err.message);
        }
    }
};

// get Gem tenders data
export const getGemTenders = async () => {
    const res = await pool.query(`
        SELECT *
        FROM gem_tenders
        ORDER BY start_date DESC
        LIMIT 10
    `);

    return res.rows;
};
