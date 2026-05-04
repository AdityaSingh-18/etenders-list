import cron from "node-cron";
import { insertGemTenders } from "../services/gem-service.js";
import { insertCentralTenders } from "../services/central-service.js";
import { insertRajasthanTenders } from "../services/rajasthan-service.js";

export const runJob = () => {
    // runs every 20 minutes
    cron.schedule("*/20 * * * *", async () => {
        try {
            // await insertGemTenders();
            // await insertCentralTenders();
            await insertRajasthanTenders();
        } 
        catch (err) {
            throw new Error("Cron failed", err);
        }
    });
};
