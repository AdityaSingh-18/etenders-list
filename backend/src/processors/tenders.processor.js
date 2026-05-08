import { scrapeTenders } from "../scrapers/tenders.scraper.js";
import { insertTenders, insertTenderDetails } from "../services/tenders.service.js";

export const processTenders = async (tendersInfo) => {
    const tenders = await scrapeTenders(tendersInfo);

    let inserted = 0;
    let skipped = 0;
    let failed = 0;

    for (const tenderDetails of tenders) {
        if (!tenderDetails.title || !tenderDetails.reference_number) {
            skipped++;
            continue;
        }

        try {
            await insertTenders(tenderDetails);
            await insertTenderDetails(tenderDetails);
            inserted++;
        } 
        catch (err) {
            failed++;
            console.error("Insert failed:", tenderDetails.tender_id, err.message);
        }
    }

    console.log(`\n${tendersInfo.source}:`);
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("Failed:", failed);
};