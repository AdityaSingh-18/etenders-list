import {
    getCategoryOptions,
    getDepartmentOptions,
    getStateOptions,
} from "../services/filter-options.service.js";

export const fetchStateOptions = async (req, reply) => {
    try {
        const data = await getStateOptions();

        return reply.send({
            success: true,
            message: "ok",
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load state options right now. Please try again.",
            data: null,
        });
    }
};

export const fetchDepartmentOptions = async (req, reply) => {
    try {
        const data = await getDepartmentOptions();

        return reply.send({
            success: true,
            message: "ok",
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load department options right now. Please try again.",
            data: null,
        });
    }
};

export const fetchCategoryOptions = async (req, reply) => {
    try {
        const data = await getCategoryOptions();

        return reply.send({
            success: true,
            message: "ok",
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: err.message || "Unable to load category options right now. Please try again.",
            data: null,
        });
    }
};
