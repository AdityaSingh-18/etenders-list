import cron from "node-cron";
import { scrapeAndStoreGem } from "../services/gem.service.js";

export const startGemJob = () => {
    // runs every 20 minutes
    cron.schedule("*/20 * * * *", async () => {
        console.log("Running GEM scraper job...");

        try {
            await scrapeAndStoreGem();
            console.log("GEM data updated ✅");
        } catch (err) {
            console.error("Cron failed", err);
        }
    });
};
