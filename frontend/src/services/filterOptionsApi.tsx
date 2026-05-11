import { api } from "./api";

export type FilterOption = {
    id: number;
    name: string;
    tender_count: number;
};

export type FilterOptionType = "states" | "departments" | "categories";

type FilterOptionsResponse = {
    success: boolean;
    data: FilterOption[];
};

export const getStateOptions = async () => {
    const res = await api.get<FilterOptionsResponse>("/filter-options/states");
    return res.data.data;
};

export const getDepartmentOptions = async () => {
    const res = await api.get<FilterOptionsResponse>("/filter-options/departments");
    return res.data.data;
};

export const getCategoryOptions = async () => {
    const res = await api.get<FilterOptionsResponse>("/filter-options/categories");
    return res.data.data;
};
