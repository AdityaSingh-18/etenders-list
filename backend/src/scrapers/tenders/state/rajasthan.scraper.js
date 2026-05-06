import { chromium } from "playwright";
import * as cheerio from "cheerio";
import { scrapeTenderDetails } from "../../details/tender-details.scraper.js";

export const scrapeRajasthanTenders = async () => {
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
    await page.goto("https://eproc.rajasthan.gov.in/nicgep/app", {
        waitUntil: "networkidle",
        timeout: 60000
    });

    // get full HTML of page
    const html = await page.content();

    // load HTML into cheerio
    const $ = cheerio.load(html);
    
    const tenders = [];
    const rows = $("#activeTenders tr");
    for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        const cols = $(row).find("td");
        const href = $(cols[0]).find("a").attr("href") || "";

        if (href) {
            const detail_url = `https://eproc.rajasthan.gov.in${href}`;
            const detailPage = await context.newPage();

            const tender_details = await scrapeTenderDetails(detailPage, detail_url, "Rajasthan Gov.");
            await detailPage.close();

            if (tender_details) {
                tenders.push(tender_details);
            }

            await page.goto("https://eproc.rajasthan.gov.in/nicgep/app", {
                waitUntil: "networkidle",
                timeout: 60000
            });

            await page.waitForSelector("#activeTenders");
        }
    }
    await browser.close();

    return tenders;
};
