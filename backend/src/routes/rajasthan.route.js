import { fetchRajasthanTenders } from "../controllers/rajasthan.controller.js";

export const rajasthanRoute = async (fastify) => {
    fastify.get("/rajasthan-tenders", fetchRajasthanTenders);
}