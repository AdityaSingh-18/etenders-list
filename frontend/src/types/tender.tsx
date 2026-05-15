import type { QuickFilterType } from "../components/tenders/filters/filterConfig";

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
    published_date: string | null;

    state: string | null;
    department: string | null;
    product_category: string | null;
};

export type ApiResponse<T> = {
    success: boolean;
    message: string;
    data: T;
};

export type TenderDetailsType = {
    // General
    organisation: string | null;
    department: string | null;
    reference_number: string | null;
    tender_id: string;
    withdrawal_allowed: boolean | null;
    tender_type: string | null;
    form_contract: string | null;
    category: string | null;
    covers: number | null;
    general_eval_allowed: boolean | null;
    itemwise_eval_allowed: boolean | null;
    payment_mode: string | null;
    multi_currency_boq_allowed: boolean | null;
    multi_currency_fee_allowed: boolean | null;
    two_stage_allowed: boolean | null;

    // Tender Fees
    tender_fee: number | null;
    processing_fee: number | null;
    fee_payable_to: string | null;
    fee_payable_at: string | null;
    fee_exemption_allowed: boolean | null;

    // EMD
    emd_amount: number | null;
    emd_exemption: boolean | null;
    emd_fee_type: string | null;
    emd_percentage: number | null;
    emd_payable_to: string | null;
    emd_payable_at: string | null;

    // Work Details
    title: string | null;
    work_description: string | null;
    nda: string | null;
    remarks: string | null;
    tender_value: number | null;
    product_category: string | null;
    sub_category: string | null;
    contract_type: string | null;
    bid_validity: number | null;
    work_period: number | null;
    location: string | null;
    pincode: string | null;
    state: string | null;
    prebid_meeting_place: string | null;
    prebid_meeting_address: string | null;
    prebid_meeting_date: string | null;
    bid_opening_place: string | null;
    nda_allowed: boolean | null;
    preferential_allowed: boolean | null;

    // Dates
    published_date: string | null;
    bid_opening: string | null;
    doc_download_sale_start: string | null;
    doc_download_sale_end: string | null;
    clarification_start: string | null;
    clarification_end: string | null;
    opening_date: string | null;
    closing_date: string | null;

    // Authority
    name: string | null;
    address: string | null;

    // Source
    source: string | null;
    detail_url: string | null;
};

export type TenderDetailsResponse = ApiResponse<TenderDetailsType>;

export type SortFilters = {
    sortBy: "opening_date" | "closing_date";
    orderBy: "latest" | "oldest";
};

export type TenderFilters = {
    state: string[];
    department: string[];
    category: string[];
    minAmount: number | null;
    maxAmount: number | null;
    dateType: QuickFilterType;
};

export type GetTendersResponse = {
    success: boolean;
    message: string;
    data: Tender[];
    totalCount: number;
};

export type LatestTendersResponse = ApiResponse<Tender[]>;

export type ClosingTodayTendersResponse = ApiResponse<Tender[]>;
