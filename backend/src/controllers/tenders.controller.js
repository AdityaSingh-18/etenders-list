import { getTenders } from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const {
            page = 1,
            sortBy = "opening_date",
            orderBy = "latest",
            minAmount = 0,
            maxAmount = 100000000000,
            dateType = "",
        } = req.query;

        const tenders = await getTenders({
            page: Number(page),
            sortBy,
            orderBy,
            minAmount,
            maxAmount,
            dateType,
        });

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};