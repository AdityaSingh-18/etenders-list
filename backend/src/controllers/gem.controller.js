import { getGemTenders } from "../services/gem.service.js";

export const fetchGemTenders = async (req, reply) => {
    try {
        const tenders = await getGemTenders();
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};