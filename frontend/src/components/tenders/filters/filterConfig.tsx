import type { TenderFilters } from "../../../types/tender";

export const defaultFilters: TenderFilters = {
    state: [],
    department: [],
    category: [],
    minAmount: null,
    maxAmount: null,
    dateType: "",
};

export type DialogType = "state" | "department" | "category" | "amount" | null;

export type QuickFilterType = "published" | "opening" | "closing";

export type RemovableFilterType =
    | "state"
    | "department"
    | "category"
    | "dateType"
    | "minAmount"
    | "maxAmount";