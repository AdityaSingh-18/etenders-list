import { chromium } from "playwright";

export const scrapeGemTenders = async () => {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        let capturedData = null;

        // 🔥 Intercept API response
        page.on("response", async (response) => {
            if (response.url().includes("all-bids-data")) {
                try {
                    const text = await response.text();

                    // Sometimes server returns HTML on block → ignore it
                    if (text.trim().startsWith("<")) return;

                    capturedData = JSON.parse(text);
                } catch (e) {
                    console.log("Parse skip");
                }
            }
        });

        await page.goto("https://bidplus.gem.gov.in/all-bids", {
            waitUntil: "networkidle"
        });

        // 🔥 Trigger real UI action (important)
        await page.waitForTimeout(3000);

        // If needed, simulate sort change (forces API call)
        await page.selectOption("select", {
            label: "Bid-Start-Date-Latest"
        }).catch(() => {});

        // wait for API to fire
        await page.waitForTimeout(5000);

        if (!capturedData) {
            throw new Error("No API data captured (blocked or selector mismatch)");
        }

        const docs = capturedData?.response?.response?.docs || [];

        console.log("Fetched tenders:", docs.length);

        return docs.map(tender => ({
            bid_number: tender.b_bid_number?.[0] || null,
            title: tender.b_category_name?.[0] || null,
            quantity: tender.b_total_quantity?.[0] || 0,

            start_date: tender.final_start_date_sort?.[0]
                ? new Date(tender.final_start_date_sort[0])
                : null,

            end_date: tender.final_end_date_sort?.[0]
                ? new Date(tender.final_end_date_sort[0])
                : null,

            ministry_name: tender.ba_official_details_minName?.[0] || null,
            department_name: tender.ba_official_details_deptName?.[0] || null
        }));

    } catch (err) {
        console.error("Scraping error:", err.message);
        return [];
    } finally {
        await browser.close();
    }
};