import { fetchTenders } from "../controllers/tenders.controller.js";

export const tendersRoute = async (fastify) => {
    fastify.get("/tenders", fetchTenders);
}