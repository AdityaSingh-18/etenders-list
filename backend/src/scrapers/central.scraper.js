import { chromium } from "playwright";
import * as cheerio from "cheerio";

export const scrapeCentralTenders = async () => {
    // launch headless chromium browser instance
    const browser = await chromium.launch({
        headless: true,
        args: ["--no-sandbox"]
    });

    const context = await browser.newContext({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
    });
    
    const page = await context.newPage();

    // wait for page to render
    await page.goto("https://etenders.gov.in/eprocure/app", {
        waitUntil: "networkidle",
        timeout: 60000
    });

    // get full HTML of page
    const html = await page.content();

    await browser.close();

    // load HTML into cheerio
    const $ = cheerio.load(html);

    const tenders = [];

    $("#activeTenders tr").each((_, row) => {
        const cols = $(row).find("td");

        let title = ($(cols[0]).text() || "").trim();
        // remove 1. 2. ... 10. from tender title 
        title = title.replace(/^\d+\.\s*/, "");
        const reference_number = ($(cols[1]).text() || "").trim();
        const end_date = ($(cols[2]).text() || "").trim();
        const start_date = ($(cols[3]).text() || "").trim();

        tenders.push({
            title,
            reference_number,
            end_date,
            start_date
        });
    });

    return tenders;
};