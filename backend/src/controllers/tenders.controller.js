import { getTenders } from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const {
            page = 1,
            sortBy = "start_date",
            orderBy = "latest",
        } = req.query;

        const tenders = await getTenders({
            page: Number(page),
            sortBy,
            orderBy,
        });

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};