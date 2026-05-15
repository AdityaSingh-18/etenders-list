import * as cheerio from "cheerio";
import { tenderExists } from "../services/tenders.service.js";
import {
    parseText,
    parseBoolean,
    parseNumber,
    parseIntSafe,
    parseDate
} from "../utils/tenderParser.js";
import { search } from "india-pincode-search";

export const scrapeTenderDetails = async (page, detail_url, source) => {
    try {
        // open details page
        await page.goto(detail_url, {
            waitUntil: "domcontentloaded",
            timeout: 60000
        });

        const html = await page.content();
        // load HTML into cheerio
        const $ = cheerio.load(html);

        const getValue = (label) => {
            // get raw string of each label
            const val = $("td.td_caption")
                .filter((_, el) => $(el).text().trim() === label)
                .next("td")
                .text()
                .trim();

            return parseText(val);
        };

        const getDepartment = (organisation) => {
            if (!organisation) return null;

            const parts = String(organisation)
                .split("||")
                .map((part) => part.trim())
                .filter((part) => part && part.toUpperCase() !== "NA");

            if (parts.length === 0)     return null;

            const departmentKeywords = [
                "DEPARTMENT",
                "MINISTRY",
                "BOARD",
                "CORPORATION",
                "AUTHORITY",
                "COMMISSION",
                "DIRECTORATE",
                "COUNCIL",
                "NIGAM",
                "PARISHAD",
                "PWD",
                "RAILWAY",
                "MUNICIPAL",
                "PANCHAYAT",
                "PANCHAYATI",
            ];

            const matchedDepartment = parts.find((part) =>
                departmentKeywords.some((keyword) =>
                    part.toUpperCase().includes(keyword)
                )
            );

            return (matchedDepartment ?? parts[0]).toUpperCase();
        };

        const tender_id = getValue("Tender ID");

        if (!tender_id) {
            console.log("tender_id missing");
            return {
                status: "skipped",
                reason: "missing_tender_id",
                data: null,
            };
        }

        const alreadyExists = await tenderExists(tender_id);

        if (alreadyExists) {
            console.log("tender_id already in db");
            return {
                status: "skipped",
                reason: "already_exists",
                data: null,
            };
        }

        const pincode = getValue("Pincode");
        const pincodeData = search(pincode);
        
        const state = pincodeData?.[0]?.state ?? null;

        const organisation = getValue("Organisation Chain");
        const department = getDepartment(organisation);

        return {
            status: "success",
            reason: null,
            data: {
                // Basic details
                organisation,
                department,
                reference_number: getValue("Tender Reference Number"),
                tender_id,
                withdrawal_allowed: parseBoolean(getValue("Withdrawal Allowed")),
                tender_type: getValue("Tender Type"),
                form_contract: getValue("Form Of Contract"),
                category: getValue("Tender Category"),
                covers: parseIntSafe(getValue("No. of Covers")),
                general_eval_allowed: parseBoolean(getValue("General Technical Evaluation Allowed")),
                itemwise_eval_allowed: parseBoolean(getValue("ItemWise Technical Evaluation Allowed")),
                payment_mode: getValue("Payment Mode"),
                multi_currency_boq_allowed: parseBoolean(getValue("Is Multi Currency Allowed For BOQ")),
                multi_currency_fee_allowed: parseBoolean(getValue("Is Multi Currency Allowed For Fee")),
                two_stage_allowed: parseBoolean(getValue("Allow Two Stage Bidding")),

                // Tender Fees details
                tender_fee: parseNumber(getValue("Tender Fee in ₹")),
                processing_fee: parseNumber(getValue("Processing Fee in ₹")),
                fee_payable_to: getValue("Fee Payable To"),
                fee_payable_at: getValue("Fee Payable At"),
                fee_exemption_allowed: parseBoolean(getValue("Tender Fee Exemption Allowed")),

                // EMD Fee details
                emd_amount: parseNumber(getValue("EMD Amount in ₹")),
                emd_exemption: parseBoolean(getValue("EMD Exemption Allowed")),
                emd_fee_type: getValue("EMD Fee Type"),
                emd_percentage: parseNumber(getValue("EMD Percentage")),
                emd_payable_to: getValue("EMD Payable To"),
                emd_payable_at: getValue("EMD Payable At"),

                // Work Details
                title: getValue("Title"),
                work_description: getValue("Work Description"),
                nda: getValue("NDA/Pre Qualification"),
                remarks: getValue("Independent External Monitor/Remarks"),
                tender_value: parseNumber(getValue("Tender Value in ₹")),
                product_category: getValue("Product Category"),
                sub_category: getValue("Sub category"),
                contract_type: getValue("Contract Type"),
                bid_validity: parseIntSafe(getValue("Bid Validity(Days)")),
                work_period: parseIntSafe(getValue("Period Of Work(Days)")),
                location: getValue("Location"),
                pincode,
                state,
                prebid_meeting_place: getValue("Pre Bid Meeting Place"),
                prebid_meeting_address: getValue("Pre Bid Meeting Address"),
                prebid_meeting_date: parseDate(getValue("Pre Bid Meeting Date")),
                bid_opening_place: getValue("Bid Opening Place"),
                nda_allowed: parseBoolean(getValue("Should Allow NDA Tender")),
                preferential_allowed: parseBoolean(getValue("Allow Preferential Bidder")),

                // Dates
                published_date: parseDate(getValue("Published Date")),
                bid_opening: parseDate(getValue("Bid Opening Date")),
                doc_download_sale_start: parseDate(getValue("Document Download / Sale Start Date")),
                doc_download_sale_end: parseDate(getValue("Document Download / Sale End Date")),
                clarification_start: parseDate(getValue("Clarification Start Date")),
                clarification_end: parseDate(getValue("Clarification End Date")),
                opening_date: parseDate(getValue("Bid Submission Start Date")),
                closing_date: parseDate(getValue("Bid Submission End Date")),

                // Inviting Authority
                name: getValue("Name"),
                address: getValue("Address"),

                source,
                // Document URL
                detail_url
            }
        };
    } 
    catch (err) {        
        return {
            status: "failed",
            reason: err.message,
            data: null,
        };
    }
};