import { api } from "./api";
import type {
    ClosingTodayTendersResponse,
    GetTendersResponse,
    LatestTendersResponse,
    SortFilters,
    TenderDetailsResponse,
    TenderFilters,
} from "../types/tender";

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
}: GetTendersParams): Promise<GetTendersResponse> => {
    const res = await api.get<GetTendersResponse>("/tenders", {
        params: {
            page,

            q: searchQuery || undefined,

            sortBy: sortFilters.sortBy,
            orderBy: sortFilters.orderBy,

            state:
                tenderFilters.state.length > 0
                    ? tenderFilters.state.join(",")
                    : undefined,

            department:
                tenderFilters.department.length > 0
                    ? tenderFilters.department.join(",")
                    : undefined,

            category:
                tenderFilters.category.length > 0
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
): Promise<TenderDetailsResponse> => {
    const res = await api.get<TenderDetailsResponse>(`/tender-details/${encodeURIComponent(tenderId)}`);

    return res.data;
};

export const getLatestTenders = async (): Promise<LatestTendersResponse> => {
    const res = await api.get<LatestTendersResponse>("/tenders/latest");

    return res.data;
};

export const getClosingTodayTenders = async (): Promise<ClosingTodayTendersResponse> => {
    const res = await api.get<ClosingTodayTendersResponse>("/tenders/closing-today");

    return res.data;
};
