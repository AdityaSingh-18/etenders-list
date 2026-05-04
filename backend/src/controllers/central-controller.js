import { getCentralTenders } from "../services/central-service.js";

export const fetchCentralTenders = async (req, reply) => {
    try {
        const page = Math.max(1, Number(req.query.page || 1));
        const sortBy = req.query.sortBy || "start_date";
        const orderBy = req.query.orderBy || "latest";
        
        const tenders = await getCentralTenders(page, sortBy, orderBy);
        
        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};