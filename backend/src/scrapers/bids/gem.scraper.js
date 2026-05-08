import { chromium } from "playwright";

export const scrapeGeMBiddings = async () => {
    // launch headless chromium browser instance
    const browser = await chromium.launch({
        headless: true,
        args: ["--no-sandbox"]
    });

    const context = await browser.newContext({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
    });
    
    const page = await context.newPage();

    // wait for the api call on load 
    const responsePromise = page.waitForResponse((res) =>
        res.url().includes("all-bids-data")
    );

    await page.goto("https://bidplus.gem.gov.in/all-bids", {
        waitUntil: "networkidle",
        timeout: 60000
    });
    
    // wait for api to load
    const response = await responsePromise;

    if (!response.ok()) {
        throw new Error(`GeM API responded with status ${response.status()}`);
    }
        
    const json = await response.json();
    // store json data from all-bids-data api
    const tendersData = json.response?.response?.docs || [];

    await browser.close();

    // change raw api data and return
    return tendersData.map(tender => {
        const parent = tender.b_bid_number_parent?.[0];
        const bid = tender.b_bid_number?.[0];
        const id = tender.b_id?.[0];
    
        return {
            bid_number: parent || bid || null,
    
            ra_number: parent ? bid || null : null,
    
            title: tender.b_category_name?.[0] || null,
            quantity: tender.b_total_quantity?.[0] || 0,
    
            opening_date: tender.final_start_date_sort?.[0]
                ? new Date(tender.final_start_date_sort[0])
                : null,
    
            closing_date: tender.final_end_date_sort?.[0]
                ? new Date(tender.final_end_date_sort[0])
                : null,
    
            ministry_name: tender.ba_official_details_minName?.[0] || null,
            department_name: tender.ba_official_details_deptName?.[0] || null,
    
            bid_pdf: parent
                ? `https://bidplus.gem.gov.in/showbidDocument/${parent}`
                : (id ? `https://bidplus.gem.gov.in/showradocumentPdf/${id}` : null),
    
            ra_pdf: parent
                ? (id ? `https://bidplus.gem.gov.in/showradocumentPdf/${id}` : null)
                : null
        };
    });
};