import cron from "node-cron";
import pLimit from "p-limit";
import { tenderUrls } from "../config/tenders.config.js";
import { processTenders } from "../processors/tenders.processor.js";

let isJobRunning = false;

const formatJobTime = () => {
    return new Date()
        .toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        })
        .toUpperCase();
};

const executeJobs = async () => {

    console.log("Job started:", formatJobTime());

    try {
        const limit = pLimit(1);

        const jobs = Object.values(tenderUrls).map((tendersInfo) => {
            return limit(() => processTenders(tendersInfo));
        });

        const results = await Promise.allSettled(jobs);

        results.forEach((result) => {
            if (result.status === "rejected") {
                console.error("Job failed:", result.reason);
            }
        });

        console.log("Job finished:", formatJobTime());
    } 
    catch (err) {
        console.error("Job crashed:", err);
    } 
};

export const runJob = () => {
    executeJobs();
    cron.schedule("*/15 * * * *", executeJobs);
};