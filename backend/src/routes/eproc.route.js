import { fetchEprocTenders } from "../controllers/eproc.controller.js";

export const eprocRoute = async (fastify) => {
    fastify.get("/eproc-tenders", fetchEprocTenders);
}