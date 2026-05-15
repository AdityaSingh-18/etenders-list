import { scrapeTenders } from "../scrapers/tenders.scraper.js";
import { insertTenders, insertTenderDetails } from "../services/tenders.service.js";

export const processTenders = async (tendersInfo) => {
    const tenders = await scrapeTenders(tendersInfo);

    let inserted = 0;
    let skipped = 0;
    let failed = 0;

    for (const tender of tenders) {
        const tenderDetails = tender.data;

        if(tender.status === "failed"){
            failed++;
        }
        else if(tender.status === "skipped" || !tenderDetails.title || !tenderDetails.reference_number){
            skipped++;
        }
        else{
            try{
                const isInserted = await insertTenders(tenderDetails);
                const isDetailsInserted = await insertTenderDetails(tenderDetails);
                if(!isInserted || !isDetailsInserted){
                    skipped++;
                }
                else   inserted++;
            }
            catch (err) {
                skipped++;
                console.error(
                    "Insert failed:",
                    tenderDetails.tender_id || tenderDetails.reference_number,
                    err.message
                );
            }
        }
    }

    console.log(`\n${tendersInfo.source}:`);
    console.log("Inserted:", inserted);
    console.log("Skipped:", skipped);
    console.log("Failed:", failed);
};
