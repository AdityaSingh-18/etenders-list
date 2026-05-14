import { getTenderDetails } from "../services/tenders.service.js";

export const fetchTenderDetails = async (req, reply) => {
    try {
        const { tender_id } = req.params;

        if (!tender_id) {
            return reply.status(400).send({ error: "Invalid tender id" });
        }

        const tender = await getTenderDetails(tender_id);

        if (!tender) {
            return reply.status(404).send({ error: "Tender not found" });
        }

        return reply.send(tender);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tender details" });
    }
};
