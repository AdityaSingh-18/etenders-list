import { getTenders } from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const tenders = await getTenders();

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};