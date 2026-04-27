import { pool } from "../db/pool.js";
import { scrapeRajasthanTenders } from "../scrapers/rajasthan.scraper.js";

// insert new data in table
export const insertRajasthanTenders = async () => {
    const tenders = await scrapeRajasthanTenders();

    for (const tender of tenders) {
        if (!tender?.title) {
            throw new Error("Invalid tender");
        }

        try{
            // insert data in rajasthan_table
            const res = await pool.query(
                `INSERT INTO rajasthan_table (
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
            throw new Error("Insert failed:", err.message);            
        }
    }
};

// get rajasthan tenders data
export const getRajasthanTenders = async (page = 1) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    const res = await pool.query(
        `
        SELECT *
        FROM rajasthan_table
        ORDER BY start_date DESC
        LIMIT $1 OFFSET $2
        `,
        [limit, offset]
    );

    const countRes = await pool.query(
        `SELECT COUNT(*) FROM rajasthan_table`
    );

    return {
        data: res.rows,
        totalCount: Number(countRes.rows[0].count)
    };
};
