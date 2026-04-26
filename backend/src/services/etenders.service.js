import { pool } from "../db/pool.js";
import { scrapeEtendersTenders } from "../scrapers/etenders.scraper.js";

// insert new data in etenders table
export const insertEtendersTenders = async () => {
    const tenders = await scrapeEtendersTenders();
    for (const tender of tenders) {
        if (!tender?.title) {
            throw new Error("Invalid tender");
        }
        try{
            // insert data in etenders table
            const res = await pool.query(
                `INSERT INTO etenders_tenders (
                    title,
                    reference_number,

                    start_date,
                    end_date
                )
                VALUES ($1,$2,$3,$4)
                ON CONFLICT (title) DO NOTHING`,
                [
                    tender.title,
                    tender.reference_number,

                    tender.start_date,
                    tender.end_date
                ],
            );
        }
        catch(err) {
            console.error("Insert failed:", err.message);
        }
    }
};

// get Etenders tenders data
export const getEtendersTenders = async () => {
    const res = await pool.query(`
        SELECT *
        FROM etenders_tenders
        ORDER BY start_date DESC
        LIMIT 10
    `);

    return res.rows;
};
