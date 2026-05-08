import { getTenders } from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const {
            page = 1,
            
            sortBy = "opening_date",
            orderBy = "latest",
            
            organization = "",
            state = "",

            minAmount = null,
            maxAmount = null,

            dateType = "",
        } = req.query;

        const tenders = await getTenders({
            page: Number(page),

            sortBy,
            orderBy,

            organization: organization
                ? organization.split(",")
                : [],

            state: state
                ? state.split(",")
                : [],

            minAmount:
                minAmount !== null
                    ? Number(minAmount)
                    : null,

            maxAmount:
                maxAmount !== null
                    ? Number(maxAmount)
                    : null,

            dateType,
        });

        return reply.send(tenders);
    } 
    catch (err) {
        req.log.error(err);
        return reply.status(500).send({ error: "Failed to fetch tenders" });
    }
};