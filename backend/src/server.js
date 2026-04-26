import Fastify from "fastify";
import cors from "@fastify/cors";
import { database } from "./db/database.js";
import { runJob } from "./jobs/runJob.js";
import { gemRoute } from "./routes/gem.route.js";
import { centralRoute } from "./routes/central.route.js";
import { rajasthanRoute } from "./routes/rajasthan.route.js";
import { insertGemTenders } from "./services/gem.service.js";
import { insertCentralTenders } from "./services/central.service.js";
import { insertRajasthanTenders } from "./services/rajasthan.service.js";

const fastify = Fastify({ 
    logger: true 
});

fastify.register(cors, { origin: ["http://localhost:5173"] });

fastify.register(gemRoute, { prefix: "/api" });
fastify.register(centralRoute, { prefix: "/api" });
fastify.register(rajasthanRoute, { prefix: "/api" });

const start = async () => {
    try {
        await database();
        await insertGemTenders();
        await insertCentralTenders();
        await insertRajasthanTenders();
        await fastify.listen({ port: 3000, host: "0.0.0.0" });
        runJob();
        fastify.log.info("Server running on http://localhost:3000");
    } 
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
