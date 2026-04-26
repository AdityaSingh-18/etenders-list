import { getEtendersTenders } from "../services/etenders.service.js";

export const fetchEtendersTenders = async (req, reply) => {
    try {
        const tenders = await getEtendersTenders();
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};