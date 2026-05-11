import { pool } from "../db/pool.js";

const insertFilterOption = async (tableName, name) => {
    if (!name)   return;

    const value = String(name).trim().toUpperCase();

    if (!value || value === "NA") return;

    await pool.query(
        `
        INSERT INTO ${tableName} (name, tender_count)
        VALUES ($1, 1)
        ON CONFLICT (name)
        DO UPDATE SET
            tender_count = ${tableName}.tender_count + 1
        `,
        [value]
    );
};

export const insertFilterOptions = async (tender_details) => {
    await insertFilterOption("states", tender_details.state);
    await insertFilterOption("departments", tender_details.department);
    await insertFilterOption("categories", tender_details.product_category);
};

const getOptions = async (tableName) => {
    const res = await pool.query(`
        SELECT id, name, tender_count
        FROM ${tableName}
        ORDER BY tender_count DESC, name ASC
    `);

    console.log(res);
    return res.rows;
};

export const getStateOptions = async () => {
    return getOptions("states");
};

export const getDepartmentOptions = async () => {
    return getOptions("departments");
};

export const getCategoryOptions = async () => {
    return getOptions("categories");
};
