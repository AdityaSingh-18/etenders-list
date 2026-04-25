import { fetchGemTenders } from "../controllers/gem.controller.js";

export const gemRoute = async (fastify) => {
    fastify.get("/gem-tenders", fetchGemTenders);
}