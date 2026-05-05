import cron from "node-cron";
import pLimit from "p-limit";

export const runJob = () => {
    // runs every 20 minutes
    cron.schedule("*/20 * * * *", async () => {
        console.log("Cron started:", new Date().toISOString());
        try {
            const limit = pLimit(3);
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
            });

            console.log("Cron finished:", new Date().toISOString());
        } 
        catch (err) {
            console.error("Cron crashed", err);
        }
    });
};
