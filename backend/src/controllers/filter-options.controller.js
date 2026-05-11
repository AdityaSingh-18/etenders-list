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
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: "Failed to fetch state options",
        });
    }
};

export const fetchDepartmentOptions = async (req, reply) => {
    try {
        const data = await getDepartmentOptions();

        return reply.send({
            success: true,
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: "Failed to fetch department options",
        });
    }
};

export const fetchCategoryOptions = async (req, reply) => {
    try {
        const data = await getCategoryOptions();

        return reply.send({
            success: true,
            data,
        });
    } 
    catch (err) {
        req.log.error(err);

        return reply.status(500).send({
            success: false,
            message: "Failed to fetch category options",
        });
    }
};
