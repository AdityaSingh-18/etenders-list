import cron from "node-cron";
import { insertGemTenders } from "../services/gem.service.js";
import { insertEtendersTenders } from "../services/etenders.service.js";
import { insertEprocTenders } from "../services/eproc.service.js";

export const runJob = () => {
    // runs every 20 minutes
    cron.schedule("*/20 * * * *", async () => {
        console.log("Running Scraper job...");

        try {
            await insertGemTenders();
            await insertEtendersTenders();
            await insertEprocTenders();
            console.log("Data updated");
        } catch (err) {
            console.error("Cron failed", err);
        }
    });
};
