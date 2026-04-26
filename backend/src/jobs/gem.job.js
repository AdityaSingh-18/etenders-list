import cron from "node-cron";
import { scrapeAndStoreGem } from "../services/gem.service.js";
import { scrapeAndStoreEproc } from "../services/eproc.service.js";

export const startGemJob = () => {
    // runs every 20 minutes
    cron.schedule("*/20 * * * *", async () => {
        console.log("Running Scraper job...");

        try {
            await scrapeAndStoreGem();
            await scrapeAndStoreEproc();
            console.log("Data updated");
        } catch (err) {
            console.error("Cron failed", err);
        }
    });
};
