import { fetchTenderDetails } from "../controllers/details.controller.js";
import { fetchRajasthanTenders } from "../controllers/rajasthan.controller.js";

export const rajasthanRoute = async (fastify) => {
    fastify.get("/rajasthan-tenders", fetchRajasthanTenders);
    fastify.get("/rajasthan-tenders/:id", fetchTenderDetails);
}