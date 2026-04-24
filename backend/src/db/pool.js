// Pool to manage multiple db connections
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

// create Pool instance
export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
})
