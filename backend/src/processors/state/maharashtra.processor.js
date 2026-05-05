import { scrapeMaharashtraTenders } from "../../scrapers/tenders/state/maharashtra.scraper.js";
import { insertTender, insertTenderDetails } from "../../services/tenders.service.js";

export const processMaharashtra = async () => {
    const tenders = await scrapeMaharashtraTenders();

    let inserted = 0, skipped = 0, failed = 0;
    for (const tender of tenders) {
        if (!tender.title || !tender.reference_number) {
            skipped++;
            continue;
        }

        try {
            await insertTender(tender);
            await insertTenderDetails(tender);
            inserted++;
        } 
        catch (err) {
            failed++;
            console.error("Insert failed:", tender.tender_id, err.message);
        }
    }
    console.log("Maharashtra Tender:");
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("Failed:", failed);
};