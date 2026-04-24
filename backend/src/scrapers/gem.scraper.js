import { chromium } from "playwright";

export const scrapeGemTenders = async () => {
    const browser = await chromium.launch({
        headless: true,
        args: ["--no-sandbox"]
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    let tendersData = null;

    page.on("response", async (response) => {
        const url = response.url();

        if (url.includes("all-bids-data")) {
            try {
                const json = await response.json();
                tendersData = json.response?.response?.docs;
            } 
            catch (err) {
                throw new Error("Failed to parse GeM API response");
            }
        }
    });

    await page.goto("https://bidplus.gem.gov.in/all-bids");

    await page.waitForTimeout(5000);

    await browser.close();

    return tendersData.map((tender) => {
        return {
            bid_number: tender.b_bid_number_parent?.[0] || "",
            ra_number: tender.b_bid_number?.[0] || "",

            title: tender.b_category_name?.[0] || "",
            quantity: tender.b_total_quantity?.[0] || "0",

            start_date: tender.final_start_date_sort?.[0] || null,
            end_date: tender.final_end_date_sort?.[0] || null,

            ministry_name: tender.ba_official_details_minName?.[0] || "",
            department_name: tender.ba_official_details_deptName?.[0] || "",

            bid_pdf: tender.b_id_parent?.[0]
                ? `https://bidplus.gem.gov.in/showradocumentPdf/${tender.b_id_parent[0]}`
                : null,
            ra_pdf: tender.b_id?.[0]
                ? `https://bidplus.gem.gov.in/showradocumentPdf/${tender.b_id[0]}`
                : null
        };
    });
}
