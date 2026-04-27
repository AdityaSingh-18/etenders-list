import { pool } from "../db/pool.js";
import { scrapeCentralTenders } from "../scrapers/central.scraper.js";

// insert new tenders in table
export const insertCentralTenders = async () => {
    const tenders = await scrapeCentralTenders();
    for (const tender of tenders) {
        if (!tender?.title) {
            throw new Error("Invalid tender");
        }
        try{
            // insert data in central_table
            const res = await pool.query(
                `INSERT INTO central_table (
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

// get central tenders data
export const getCentralTenders = async (page = 1) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    const res = await pool.query(
        `
        SELECT *
        FROM central_table
        ORDER BY start_date DESC
        LIMIT $1 OFFSET $2
        `,
        [limit, offset]
    );

    const countRes = await pool.query(
        `SELECT COUNT(*) FROM central_table`
    );

    return {
        data: res.rows,
        totalCount: Number(countRes.rows[0].count)
    };
};
