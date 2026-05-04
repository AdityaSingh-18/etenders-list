import { getTenderDetails } from "../services/rajasthan-service.js";

export const fetchTenderDetails = async (req, reply) => {
    try {
        const id = Number(req.params.id);

        if (!id) {
            return reply.status(400).send({ error: "Invalid tender id" });
        }

        const tender = await getTenderDetails(id);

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