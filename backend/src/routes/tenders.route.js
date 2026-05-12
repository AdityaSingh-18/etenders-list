import {
    fetchTenders,
    fetchLatestTenders,
    fetchClosingTodayTenders,
    fetchTenderDetails,
} from "../controllers/tenders.controller.js";

export const tendersRoute = async (fastify) => {
    fastify.get("/tenders", fetchTenders);
    
    fastify.get("/tenders/latest", fetchLatestTenders);
    
    fastify.get("/tenders/closing-today", fetchClosingTodayTenders);

    fastify.get("/tenders/:tender_id", fetchTenderDetails);
};