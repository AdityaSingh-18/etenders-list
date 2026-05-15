import { 
    getTenders,
    getLatestTenders, 
    getClosingTodayTenders
} from "../services/tenders.service.js";

export const fetchTenders = async (req, reply) => {
    try {
        const {
            page = 1,

            q = "",
            
            sortBy = "opening_date",
            orderBy = "latest",
            
            state = "",
            department = "",
            category = "", 

            minAmount = null,
            maxAmount = null,

            dateType = "",
        } = req.query;

        const tenders = await getTenders({
            page: Number(page),

            q,

            sortBy,
            orderBy,

            state: state
                ? state.split(",")
                : [],

            department: department
                ? department.split(",")
                : [],
            
            category: category
                ? category.split(",")
                : [],

            minAmount: minAmount !== null
                ? Number(minAmount)
                : null,

            maxAmount: maxAmount !== null
                ? Number(maxAmount)
                : null,

            dateType,
        });

         return reply.send({
            success: true,
            message: "ok",
            data: tenders.data,
            totalCount: tenders.totalCount,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load tenders right now. Please refresh the page or try again later.",
            data: null,
        });
    }
};


export const fetchLatestTenders = async (req, reply) => {
    try {
        const tenders = await getLatestTenders();

        return reply.send({
            success: true,
            message: "ok",
            data: tenders,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load latest tenders right now. Please refresh the page.",
            data: null,
        });
    }
};


export const fetchClosingTodayTenders = async (req, reply) => {
    try {
        const tenders = await getClosingTodayTenders();

         return reply.send({
            success: true,
            message: "ok",
            data: tenders,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load closing today tenders right now. Please refresh the page.",
            data: null,
        });
    }
};
