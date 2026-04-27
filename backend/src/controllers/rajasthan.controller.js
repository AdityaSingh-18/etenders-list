import { getRajasthanTenders } from "../services/rajasthan.service.js";

export const fetchRajasthanTenders = async (req, reply) => {
    try {
        const page = Math.max(1, Number(req.query.page || 1));

        const tenders = await getRajasthanTenders(page);
        
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};