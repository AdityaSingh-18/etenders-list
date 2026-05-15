import { getTenderDetails } from "../services/tenders.service.js";

export const fetchTenderDetails = async (req, reply) => {
    try {
        const { tender_id } = req.params;

        if (!tender_id) {
            return reply.status(400).send({
                success: false,
                message: "Invalid tender ID",
                data: null,
            });
        }

        const tender = await getTenderDetails(tender_id);

        if (!tender) {
            return reply.status(404).send({
                success: false,
                message: "Tender details not found.",
                data: null,
            });
        }

        return reply.send({
            success: true,
            message: "ok",
            data: tender,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load tender details right now. Please try again.",
            data: null,
        });
    }
};
