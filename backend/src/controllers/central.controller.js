import { getCentralTenders } from "../services/central.service.js";

export const fetchCentralTenders = async (req, reply) => {
    try {
        const tenders = await getCentralTenders();
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};