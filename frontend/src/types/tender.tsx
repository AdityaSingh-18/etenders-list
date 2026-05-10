export type Tender = {
    id: number;
    tender_type: string | null;
    source: string;
    tender_id: string;
    title: string;
    reference_number: string;
    tender_value: number | null;
    opening_date: string | null;
    closing_date: string | null;
    product_category: string | null;
    state: string | null;
};

export type SortFilters = {
    sortBy: "opening_date" | "closing_date";
    orderBy: "latest" | "oldest";
};

export type TenderFilters = {
    organisation: string[];
    state: string[];
    minAmount: number | null;
    maxAmount: number | null;
    dateType: "published" | "opening" | "closing" | "";
};

export type GetTendersResponse = {
    data: Tender[];
    totalCount: number;
};
