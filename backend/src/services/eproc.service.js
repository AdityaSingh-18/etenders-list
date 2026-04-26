import { pool } from "../db/pool.js";
import { scrapeEprocTenders } from "../scrapers/eproc.scraper.js";

export const insertEprocTenders = async (tender) => {
    if (!tender?.refernce_number) {
        throw new Error("Invalid tender");
    }

    // insert data in eproc table
    const res = await pool.query(
        `INSERT INTO erpoc_tenders (
            title,
            reference_number,

            start_date,
            end_date,
        )
        VALUES ($1,$2,$3,$4)
        ON CONFLICT (reference_number) DO NOTHING`,
        [
            tender.title,
            tender.refernce_number,

            tender.start_date,
            tender.end_date,
        ],
    );

    return res.rowCount > 0;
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

// scrape and store for cron
export const scrapeAndStoreEproc = async () => {
    const tenders = await scrapeEprocTenders();

    let insertedCount = 0;

    for (const tender of tenders) {
        if (!tender?.refernce_number) {
            console.warn("Missing reference_number:", tender);
        }
        try {
            const inserted = await insertEprocTenders(tender);
            if (inserted)      insertedCount++;
        } 
        catch (err) {
            console.error("Insert failed:", err.message);
        }
    }

    console.log(`Inserted ${insertedCount} new tenders`);
};