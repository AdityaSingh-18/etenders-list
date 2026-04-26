import { fetchEtendersTenders } from "../controllers/etenders.controller.js";

export const etendersRoute = async (fastify) => {
    fastify.get("/etenders-tenders", fetchEtendersTenders);
}