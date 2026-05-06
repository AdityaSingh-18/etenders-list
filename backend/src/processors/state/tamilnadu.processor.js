import { scrapeTamilNaduTenders } from "../../scrapers/tenders/state/tamilnadu.scraper.js";
import { insertTenders, insertTenderDetails } from "../../services/tenders.service.js";

export const processTamilNadu = async () => {
    const tenders = await scrapeTamilNaduTenders();

    let inserted = 0, skipped = 0, failed = 0;
    for (const tender_details of tenders) {
        if (!tender_details.title || !tender_details.reference_number) {
            skipped++;
            continue;
        }

        try {
            await insertTenders(tender_details);
            await insertTenderDetails(tender_details);
            inserted++;
        } 
        catch (err) {
            failed++;
            console.error("Insert failed:", tender_details.tender_id, err.message);
        }
    }
    console.log("Tamil Nadu Tender:");
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("Failed:", failed);
};