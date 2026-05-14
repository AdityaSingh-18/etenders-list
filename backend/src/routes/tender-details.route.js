import { fetchTenderDetails } from "../controllers/tenders.controller.js";

export const tenderDetailsRoute = async (fastify) => {
    fastify.get("/tender-details/:tender_id", fetchTenderDetails);
};