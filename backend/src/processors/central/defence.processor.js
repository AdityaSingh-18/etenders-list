import { scrapeDefenceTenders } from "../../scrapers/tenders/central/defence.scraper.js";
import { insertTenders, insertTenderDetails } from "../../services/tenders.service.js";

export const processDefence = async () => {
    const tenders = await scrapeDefenceTenders();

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
    console.log("Defence Tenders");
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("Failed:", failed);
};