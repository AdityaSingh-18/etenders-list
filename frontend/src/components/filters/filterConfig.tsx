import type { TenderFilters } from "../../context/tenderContext";

export const orgOptions = ["Railways", "PWD", "Defence", "Oil", "Municipal"];

export const stateOptions = ["Rajasthan", "Maharashtra", "UP", "Tamil Nadu"];

export const defaultFilters: TenderFilters = {
    organization: [],
    state: [],
    minAmount: null,
    maxAmount: null,
    dateType: "",
};

export type DialogType = "org" | "state" | "amount" | null;

export type QuickFilterType = "published" | "opening" | "closing";

export type RemovableFilterType =
    | "organization"
    | "state"
    | "dateType"
    | "minAmount"
    | "maxAmount";