import cron from "node-cron";
import pLimit from "p-limit";
import { tenderUrls } from "../config/tenders.config.js";
import { processTenders } from "../processors/tenders.processor.js";
import { formatDateTime } from "../utils/formatDateTime.js";

const CONCURRENT_JOB_LIMIT = 1;

const executeJobs = async () => {
    console.log("Job started:", formatDateTime());
    try {
        const limit = pLimit(CONCURRENT_JOB_LIMIT);

        const jobs = Object.values(tenderUrls).map((tendersInfo) => {
            return limit(() => processTenders(tendersInfo));
        });

        const results = await Promise.allSettled(jobs);

        results.forEach((result) => {
            if (result.status === "rejected") {
                console.error("Job failed:", result.reason);
            }
        });

        console.log("Job finished:", formatDateTime());
    } 
    catch (err) {
        console.error("Job crashed:", err);
    } 
};

export const runJob = () => {
    executeJobs();
    cron.schedule("*/15 * * * *", executeJobs);
};
