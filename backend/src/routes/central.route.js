import { fetchCentralTenders } from "../controllers/central.controller.js";

export const centralRoute = async (fastify) => {
    fastify.get("/central-tenders", fetchCentralTenders);
}