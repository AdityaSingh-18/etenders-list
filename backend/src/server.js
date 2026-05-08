import Fastify from "fastify";
import cors from "@fastify/cors";
import { tendersDB } from "./db/tenders.db.js";
import { tenderDetailsDB } from "./db/tender-details.db.js";
import { tendersRoute } from "./routes/tenders.route.js";
import { tenderDetailsRoute } from "./routes/tender-details.route.js";
import { runJob } from "./jobs/runJob.js";
import { gemRoute } from "./routes/gem.route.js";
import { getTenders } from "./services/tenders.service.js";

const fastify = Fastify();

fastify.register(cors, { origin: ["*"] });

fastify.register(tendersRoute, { prefix: "/api" });
fastify.register(tenderDetailsRoute, { prefix: "/api" });
fastify.register(gemRoute, { prefix: "/api" });

const start = async () => {
    try {
        await tendersDB();
        await tenderDetailsDB();
        await getTenders({});
        await fastify.listen({ port: 3000, host: "0.0.0.0" });
        // runJob();
        fastify.log.info("Server running on http://localhost:3000");
    } 
    catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();
