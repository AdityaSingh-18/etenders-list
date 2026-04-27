import { getGemTenders } from "../services/gem.service.js";

export const fetchGemTenders = async (req, reply) => {
    try {
        const page = Math.max(1, Number(req.query.page || 1));

        const tenders = await getGemTenders(page);

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};