import { pool } from "../db/pool.js";
import { scrapeGemTenders } from "../scrapers/gem.scraper.js";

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

// get Gem tenders data
export const getGemTenders = async () => {
    const res = await pool.query(`
        SELECT *
        FROM gem_tenders
        ORDER BY start_date DESC
        LIMIT 100
    `);

    return res.rows;
};

// scrape and store for cron
export const scrapeAndStoreGem = async () => {
    const tenders = await scrapeGemTenders();

    let insertedCount = 0;

    for (const tender of tenders) {
        if (!tender?.bid_number) {
            console.warn("❌ Missing bid_number:", tender);
        }
        try {
            const inserted = await insertGemTenders(tender);
            if (inserted)      insertedCount++;
        } 
        catch (err) {
            console.error("Insert failed:", err.message);
        }
    }

    console.log(`Inserted ${insertedCount} new tenders`);
};