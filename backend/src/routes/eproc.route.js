import { fetchEprocTenders } from "../controllers/eproc.controller.js";

export const gemRoute = async (fastify) => {
    fastify.get("/eroc-tenders", fetchEprocTenders);
}