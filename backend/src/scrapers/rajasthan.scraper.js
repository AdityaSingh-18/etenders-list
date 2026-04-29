import { chromium } from "playwright";
import * as cheerio from "cheerio";
import { scrapeTenderDetails } from "./details/tender-details.scraper.js";
import { insertTenderDetails } from "../services/rajasthan.service.js";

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

        let title = ($(cols[0]).text() || "").trim();
        title = title.replace(/^\d+\.\s*/, "");

        const reference_number = ($(cols[1]).text() || "").trim();
        const start_date = ($(cols[3]).text() || "").trim();
        const end_date = ($(cols[2]).text() || "").trim();

        const href = $(cols[0]).find("a").attr("href") || "";

        if (href) {
            const detail_url = `https://eproc.rajasthan.gov.in${href}`;
            const detailPage = await context.newPage();

            const tender_details = await scrapeTenderDetails(detailPage, detail_url);
            await detailPage.close();

            if (tender_details) {
                await insertTenderDetails(tender_details);
            }
                
            await page.goto("https://eproc.rajasthan.gov.in/nicgep/app", {
                waitUntil: "networkidle",
                timeout: 60000
            });
            await page.waitForSelector("#activeTenders");
        }

        tenders.push({
            title,
            reference_number,
            start_date,
            end_date
        });
    }

    await browser.close();

    return tenders;
};