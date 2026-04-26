import { getEprocTenders } from "../services/eproc.service.js";

export const fetchEprocTenders = async (req, reply) => {
    try {
        const tenders = await getEprocTenders();
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};