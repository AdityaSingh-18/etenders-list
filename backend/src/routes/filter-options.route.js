import {
    fetchCategoryOptions,
    fetchDepartmentOptions,
    fetchStateOptions,
} from "../controllers/filter-options.controller.js";

export const filterOptionsRoute = async (fastify) => {
    fastify.get("/filter-options/states", fetchStateOptions);
    fastify.get("/filter-options/departments", fetchDepartmentOptions);
    fastify.get("/filter-options/categories", fetchCategoryOptions);
};