import { pool } from "../db/pool.js";
import { scrapeEtendersTenders } from "../scrapers/etenders.scraper.js";

export const insertEtendersTenders = async (tender) => {
    if (!tender?.title) {
        throw new Error("Invalid tender");
    }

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

    return res.rowCount > 0;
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

// scrape and store for cron
export const scrapeAndStoreEtenders = async () => {
    const tenders = await scrapeEtendersTenders();

    let insertedCount = 0;

    for (const tender of tenders) {
        if (!tender?.title) {
            console.warn("Missing title:", tender);
        }
        try {
            const inserted = await insertEtendersTenders(tender);
            if (inserted)      insertedCount++;
        } 
        catch (err) {
            console.error("Insert failed:", err.message);
        }
    }

    console.log(`Inserted ${insertedCount} new tenders`);
};