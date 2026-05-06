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

const executeJobs = async () => {
    console.log("Job started:", new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).toUpperCase());

    try {
        const limit = pLimit(1);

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

        results.forEach((result) => {
            if (result.status === "rejected") {
                console.error("Job failed:", result.reason);
            }
        });

        console.log("Job finished:", new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    }).toUpperCase());
    } 
    catch (err) {
        console.error("Job crashed", err);
    }
};

export const runJob = () => {
    // executeJobs();

    cron.schedule("*/15 * * * *", executeJobs);
};