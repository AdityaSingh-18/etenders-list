import Fastify from "fastify";
import cors from "@fastify/cors";
import { startGemJob } from "./jobs/gem.job.js";
import { gemRoute } from "./routes/gem.route.js";
import { database } from "./db/database.js";
import { scrapeAndStoreGem } from "./services/gem.service.js";


const fastify = Fastify({ 
    logger: true 
});

fastify.register(cors, { origin: ["http://localhost:5173"] });

fastify.register(gemRoute, { prefix: "/api" });

const start = async () => {
    try {
        await database();
        await scrapeAndStoreGem();
        await fastify.listen({ port: 3000, host: "0.0.0.0" });
        startGemJob();
        fastify.log.info("Server running on http://localhost:3000");
    } 
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
