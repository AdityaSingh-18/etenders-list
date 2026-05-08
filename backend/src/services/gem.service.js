import { pool } from "../db/pool.js";
import { scrapeGeMBiddings } from "../scrapers/bids/gem.scraper.js";

// insert new tenders in table
export const insertGemTenders = async () => {
    const tenders = await scrapeGeMBiddings();

    for (const tender of tenders) {
        if (!tender?.bid_number) {
            throw new Error("Invalid tender", tender);
        }
        
        try{
            // insert data in gem_table
            const res = await pool.query(
                `INSERT INTO gem_table (
                    bid_number,
                    ra_number,

                    title,
                    quantity,

                    opening_date,
                    closing_date,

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

                    tender.opening_date,
                    tender.closing_date,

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
export const getGemTenders = async (
    page = 1, 
    sortBy = "opening_date", 
    orderBy = "latest"
) => {
    const limit = 10;
    const offset = (page - 1) * limit;

    const validSortFilters = ["opening_date", "closing_date"];
    const validOrders = ["latest", "oldest"];

    const sortFilter = validSortFilters.includes(sortBy)
        ? sortBy
        : "opening_date";

    const sortOrder = validOrders.includes(orderBy)
        ? (orderBy === "latest" ? "DESC" : "ASC")
        : "DESC";

    const res = await pool.query(
        `
        SELECT *
        FROM gem_table
        ORDER BY ${sortFilter} ${sortOrder}
        LIMIT $1 OFFSET $2
        `,
        [limit, offset]
    );

    const countRes = await pool.query(
        `SELECT COUNT(*) FROM gem_table`
    );

    return {
        data: res.rows,
        totalCount: Number(countRes.rows[0].count)
    };
};
