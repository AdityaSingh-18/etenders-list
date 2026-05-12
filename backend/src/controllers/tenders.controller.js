import { 
    getTenders,
    getLatestTenders, 
    getClosingTodayTenders, 
    getTenderDetails 
} from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const {
            page = 1,

            q = "",
            
            sortBy = "opening_date",
            orderBy = "latest",
            
            state = "",
            department = "",
            category = "", 

            minAmount = null,
            maxAmount = null,

            dateType = "",
        } = req.query;

        const tenders = await getTenders({
            page: Number(page),

            q,

            sortBy,
            orderBy,

            state: state
                ? state.split(",")
                : [],

            department: department
                ? department.split(",")
                : [],
            
            category: category
                ? category.split(",")
                : [],

            minAmount: minAmount !== null
                ? Number(minAmount)
                : null,

            maxAmount: maxAmount !== null
                ? Number(maxAmount)
                : null,

            dateType,
        });

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};


export const fetchLatestTenders = async (req, reply) => {
    try {
        const tenders = await getLatestTenders();

        return reply.send({ data: tenders});
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch latest tenders" });
    }
};


export const fetchClosingTodayTenders = async (req, reply) => {
    try {
        const tenders = await getClosingTodayTenders();

        return reply.send({ data: tenders });
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch closing today tenders" });
    }
};


export const fetchTenderDetails = async (req, reply) => {
    try {
        const { tender_id } = req.params;

        if (!tender_id) {
            return reply.status(400).send({ error: "Invalid tender id" });
        }

        const tender = await getTenderDetails(tender_id);

        if (!tender) {
            return reply.status(404).send({ error: "Tender not found" });
        }

        return reply.send(tender);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tender details" });
    }
};
