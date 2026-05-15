import Fastify from "fastify";
import cors from "@fastify/cors";
import { runJob } from "./jobs/runJob.js";
import { tendersDB } from "./db/tenders.db.js";
import { filterOptionsDB } from "./db/filter-options.db.js";
import { tendersRoute } from "./routes/tenders.route.js";
import { tenderDetailsRoute } from "./routes/tender-details.route.js";
import { tenderDetailsDB } from "./db/tender-details.db.js";
import { filterOptionsRoute } from "./routes/filter-options.route.js";

const fastify = Fastify();

fastify.register(cors, { origin: ["*"] });
fastify.register(tendersRoute, { prefix: "/api" });
fastify.register(tenderDetailsRoute, { prefix: "/api" });
fastify.register(filterOptionsRoute, { prefix: "/api" });

const start = async () => {
    try {
        await tendersDB();
        await tenderDetailsDB();
        await filterOptionsDB();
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
