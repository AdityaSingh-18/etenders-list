import { pool } from "../db/pool.js";
import { scrapeEprocTenders } from "../scrapers/eproc.scraper.js";

// insert new data in eproc table
export const insertEprocTenders = async () => {
    const tenders = await scrapeEprocTenders();

    for (const tender of tenders) {
        if (!tender?.title) {
            throw new Error("Invalid tender");
        }

        try{
            // insert data in eproc table
            const res = await pool.query(
                `INSERT INTO eproc_tenders (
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

// get Eproc tenders data
export const getEprocTenders = async () => {
    const res = await pool.query(`
        SELECT *
        FROM eproc_tenders
        ORDER BY start_date DESC
        LIMIT 10
    `);

    return res.rows;
};
