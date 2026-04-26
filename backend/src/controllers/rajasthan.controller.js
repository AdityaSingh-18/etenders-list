import { getRajasthanTenders } from "../services/rajasthan.service.js";

export const fetchRajasthanTenders = async (req, reply) => {
    try {
        const tenders = await getRajasthanTenders();
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};