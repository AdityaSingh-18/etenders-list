import { api } from "./api";
import type { GetTendersResponse, SortFilters, Tender, TenderDetailsType, TenderFilters } from "../types/tender";

type GetTendersParams = {
    page: number;
    searchQuery?: string;
    sortFilters: SortFilters;
    tenderFilters: TenderFilters;
};

export const getTenders = async ({
    page,
    searchQuery,
    sortFilters,
    tenderFilters,
}: GetTendersParams) => {
    const res = await api.get<GetTendersResponse>("/tenders", {
        params: {
            page,

            q: searchQuery || undefined,

            sortBy: sortFilters.sortBy,
            orderBy: sortFilters.orderBy,

            state: tenderFilters.state.length > 0
                ? tenderFilters.state.join(",")
                : undefined,

            department: tenderFilters.department.length > 0
                ? tenderFilters.department.join(",")
                : undefined,

            category: tenderFilters.category.length > 0
                ? tenderFilters.category.join(",")
                : undefined,

            minAmount: tenderFilters.minAmount ?? undefined,
            maxAmount: tenderFilters.maxAmount ?? undefined,

            dateType: tenderFilters.dateType || undefined,
        },
    });

    return res.data;
};

export const getTenderDetails = async (
    tenderId: string
): Promise<TenderDetailsType> => {
    const res = await api.get<TenderDetailsType>(
        `/tenders/${encodeURIComponent(tenderId)}`
    );

    return res.data;
}

export const getLatestTenders = async () => {
    const res = await api.get<{ data: Tender[] }>("/tenders/latest");

    return res.data;
};

export const getClosingTodayTenders = async () => {
    const res = await api.get<{ data: Tender[] }>("/tenders/closing-today");

    return res.data;
};
