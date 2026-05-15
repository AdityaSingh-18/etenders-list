import { fetchTenderDetails } from "../controllers/tender-details.controller.js";

export const tenderDetailsRoute = async (fastify) => {
    fastify.get("/tender-details/:tender_id", fetchTenderDetails);
};