import type { TenderFilters } from "../../../types/tender";

export const orgOptions = ["Railways", "PWD", "Defence", "Oil", "Municipal"];

export const stateOptions = ["Rajasthan", "Maharashtra", "UP", "Tamil Nadu"];

export const defaultFilters: TenderFilters = {
    organisation: [],
    state: [],
    minAmount: null,
    maxAmount: null,
    dateType: "",
};

export type DialogType = "org" | "state" | "amount" | null;

export type QuickFilterType = "published" | "opening" | "closing";

export type RemovableFilterType =
    | "organisation"
    | "state"
    | "dateType"
    | "minAmount"
    | "maxAmount";