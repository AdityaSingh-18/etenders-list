import Fastify from "fastify";
import cors from "@fastify/cors";
import { database } from "./db/database.js";
import { runJob } from "./jobs/runJob.js";
import { gemRoute } from "./routes/gem.route.js";
import { etendersRoute } from "./routes/etenders.route.js";
import { eprocRoute } from "./routes/eproc.route.js";
import { insertGemTenders } from "./services/gem.service.js";
import { insertEtendersTenders } from "./services/etenders.service.js";
import { insertEprocTenders } from "./services/eproc.service.js";

const fastify = Fastify({ 
    logger: true 
});

fastify.register(cors, { origin: ["http://localhost:5173"] });

fastify.register(gemRoute, { prefix: "/api" });
fastify.register(etendersRoute, { prefix: "/api" });
fastify.register(eprocRoute, { prefix: "/api" });

const start = async () => {
    try {
        await database();
        await insertGemTenders();
        await insertEtendersTenders();
        await insertEprocTenders();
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
