import { pool } from "../db/pool.js";

const insertFilterOption = async (tableName, name) => {
    if (!name)    return;

    const value = String(name).trim().toLowerCase();

    if (!value || value === "NA")    return;

    // if name is unique then insert it in db otherwise increase count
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

    // return highest count option in alphabetical order
    const res = await pool.query(`
        SELECT *
        FROM ${tableName}
        ORDER BY tender_count DESC, name ASC
    `);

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
