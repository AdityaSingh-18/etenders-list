import { api } from "./api";
import type { GetTendersResponse, SortFilters, Tender, TenderFilters } from "../types/tender";

type GetTendersParams = {
    page: number;
    sortFilters: SortFilters;
    tenderFilters: TenderFilters;
};

export const getTenders = async ({
    page,
    sortFilters,
    tenderFilters,
}: GetTendersParams) => {
    const res = await api.get<GetTendersResponse>("/tenders", {
        params: {
            page,

            sortBy: sortFilters.sortBy,
            orderBy: sortFilters.orderBy,

            organization: tenderFilters.organization.length > 0
                ? tenderFilters.organization.join(",")
                : undefined,

            state: tenderFilters.state.length > 0
                ? tenderFilters.state.join(",")
                : undefined,

            minAmount: tenderFilters.minAmount ?? undefined,
            maxAmount: tenderFilters.maxAmount ?? undefined,

            dateType: tenderFilters.dateType || undefined,
        },
    });

    return res.data;
};

export const getLatestTenders = async () => {
    const res = await api.get<{ data: Tender[] }>("/tenders/latest");

    return res.data;
};

export const getClosingTodayTenders = async () => {
    const res = await api.get<{ data: Tender[] }>("/tenders/closing-today");

    return res.data;
};