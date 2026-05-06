import cron from "node-cron";
import pLimit from "p-limit";
import { processCentralPublic } from "../processors/central/central-public.processor.js";
import { processCoal } from "../processors/central/coal.processor.js";
import { processDefence } from "../processors/central/defence.processor.js";
import { processOil } from "../processors/central/oil.processor.js";
import { processMaharashtra } from "../processors/state/maharashtra.processor.js";
import { processRajasthan } from "../processors/state/rajasthan.processor.js";
import { processTamilNadu } from "../processors/state/tamilnadu.processor.js";
import { processUP } from "../processors/state/up.processor.js";

export const runJob = () => {
    // runs every 20 minutes
    cron.schedule("*/3 * * * *", async () => {
        console.log("Cron started:", new Date().toISOString());
        try {
            /* const limit = pLimit(1);
            const jobs = [
                processCentralPublic,
                processCoal,
                processDefence,
                processOil,
                processMaharashtra,
                processRajasthan,
                processTamilNadu,
                processUP,
            ];

            const results = await Promise.allSettled(
                jobs.map(job => limit(() => job()))
            );

            results.forEach((result, i) => {
                if (result.status === "rejected") {
                    console.error(`Job failed:`, result.reason);
                }
            }); */

            await processRajasthan();

            console.log("Cron finished:", new Date().toISOString());
        } 
        catch (err) {
            console.error("Cron crashed", err);
        }
    });
};
