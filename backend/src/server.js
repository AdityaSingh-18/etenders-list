import Fastify from "fastify";
import cors from "@fastify/cors";
import { tenders } from "./db/tenders.db.js";
import { tenderDetails } from "./db/tender-details.db.js";
import { runJob } from "./jobs/runJob.js";
import { gemRoute } from "./routes/gem.route.js";
import { centralRoute } from "./routes/central.route.js";
import { rajasthanRoute } from "./routes/rajasthan.route.js";
import { getTenders } from "./services/tenders.service.js";

const fastify = Fastify();

fastify.register(cors, { origin: ["*"] });

fastify.register(gemRoute, { prefix: "/api" });
fastify.register(centralRoute, { prefix: "/api" });
fastify.register(rajasthanRoute, { prefix: "/api" });

const start = async () => {
    try {
        await tenders();
        await tenderDetails();
        await getTenders();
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
