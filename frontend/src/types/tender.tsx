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

export type TenderDetailsType = {
    // General
    organisation: string;
    department: string;
    reference_number: string;
    tender_id: string;
    withdrawal_allowed: boolean;
    tender_type: string;
    form_contract: string;
    category: string;
    covers: number;
    general_eval_allowed: boolean;
    itemwise_eval_allowed: boolean;
    payment_mode: string;
    multi_currency_boq_allowed: boolean;
    multi_currency_fee_allowed: boolean;
    two_stage_allowed: boolean;

    // Tender Fees
    tender_fee: number;
    processing_fee: number;
    fee_payable_to: string;
    fee_payable_at: string;
    fee_exemption_allowed: boolean;

    // EMD
    emd_amount: number;
    emd_exemption: boolean;
    emd_fee_type: string;
    emd_percentage: number;
    emd_payable_to: string;
    emd_payable_at: string;

    // Work Details
    title: string;
    work_description: string;
    nda: string;
    remarks: string;
    tender_value: number;
    product_category: string;
    sub_category: string;
    contract_type: string;
    bid_validity: number;
    work_period: number;
    location: string;
    pincode: string;
    prebid_meeting_place: string;
    prebid_meeting_address: string;
    prebid_meeting_date: string;
    bid_opening_place: string;
    nda_allowed: boolean;
    preferential_allowed: boolean;

    // Dates
    published: string;
    bid_opening: string;
    doc_download_sale_start: string;
    doc_download_sale_end: string;
    clarification_start: string;
    clarification_end: string;
    opening_date: string;
    closing_date: string;

    // Authority
    name: string;
    address: string;
}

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
    data: Tender[];
    totalCount: number;
};
