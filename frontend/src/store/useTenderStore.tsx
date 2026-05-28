import { create } from "zustand";
import { getTenders } from "../services/tenderApi";
import type { SortFilters, Tender, TenderFilters } from "../types/tender";
import type { QuickFilterType } from "../components/tenders/filters/filterConfig";

type FetchTendersOptions = {
    refresh?: boolean;
    page?: number;
    searchQuery?: string;
    tenderFilters?: TenderFilters;
    sortFilters?: SortFilters;
};

type TenderStore = {
    tenders: Tender[];

    currentPage: number;
    totalPages: number;
    totalCount: number;

    loading: boolean;
    refresh: boolean;
    error: string | null;

    search: string;
    searchQuery: string;

    sortFilters: SortFilters;
    tenderFilters: TenderFilters;
    openFilter: boolean;

    setTenders: (tenders: Tender[]) => void;

    setCurrentPage: (page: number) => void;
    setTotalPages: (pages: number) => void;
    setTotalCount: (count: number) => void;

    setLoading: (value: boolean) => void;
    setRefresh: (value: boolean) => void;
    setError: (value: string | null) => void;

    setSearch: (value: string) => void;
    setSearchQuery: (query: string) => void;

    setSortFilters: (filters: SortFilters) => void;
    setTenderFilters: (filters: TenderFilters) => void;

    handleQuickFilter: (value: QuickFilterType) => Promise<void>;

    setOpenFilter: (value: boolean) => void;

    clearSearchQuery: () => void;
    clearFilters: () => void;

    fetchTenders: (options?: FetchTendersOptions) => Promise<void>;
};

const limit = 10;

export const defaultTenderFilters: TenderFilters = {
    state: [],
    department: [],
    category: [],
    minAmount: null,
    maxAmount: null,
    dateType: "",
};

export const defaultSortFilters: SortFilters = {
    sortBy: "opening_date",
    orderBy: "latest",
};

export const useTenderStore = create<TenderStore>((set, get) => ({
    tenders: [],

    currentPage: 1,
    totalPages: 1,
    totalCount: 0,

    loading: false,
    refresh: false,
    error: null,

    search: "",
    searchQuery: "",

    sortFilters: defaultSortFilters,
    tenderFilters: defaultTenderFilters,
    openFilter: false,

    setTenders: (tenders) => {
        set({ tenders });
    },

    setCurrentPage: (page) => {
        set({ currentPage: page });
    },

    setTotalPages: (pages) => {
        set({ totalPages: pages });
    },

    setTotalCount: (count) => {
        set({ totalCount: count });
    },

    setLoading: (value) => {
        set({ loading: value });
    },

    setRefresh: (value) => {
        set({ refresh: value });
    },

    setError: (value) => {
        set({ error: value });
    },

    setSearch: (value) => {
        set({ search: value });
    },

    setSearchQuery: (query) => {
        set({ searchQuery: query });
    },

    setSortFilters: (filters) => {
        set({ sortFilters: filters });
    },

    setTenderFilters: (filters) => {
        set({ tenderFilters: filters });
    },

    handleQuickFilter: async (value) => {
        const state = get();

        const updatedFilters: TenderFilters = {
            ...state.tenderFilters,
            dateType: value,
        };

        set({
            tenderFilters: updatedFilters,
            currentPage: 1,
        });

        await state.fetchTenders({
            refresh: false,
            page: 1,
            tenderFilters: updatedFilters,
        });
    },

    setOpenFilter: (value) => {
        set({ openFilter: value });
    },

    clearSearchQuery: () => {
        set({ searchQuery: "", search: "" });
    },

    clearFilters: () => {
        set({
            tenderFilters: defaultTenderFilters,
            currentPage: 1,
        });
    },

    fetchTenders: async (options) => {
        const state = get();

        const refresh = options?.refresh ?? false;
        const page = options?.page ?? state.currentPage;

        const tenderFilters = options?.tenderFilters ?? state.tenderFilters;
        const sortFilters = options?.sortFilters ?? state.sortFilters;
        const searchQuery = options?.searchQuery ?? state.searchQuery;

        try {
            if (refresh) {
                set({ refresh: true, error: null });
            } 
            else {
                set({ loading: true, error: null });
            }

            const response = await getTenders({
                page,
                searchQuery,
                tenderFilters,
                sortFilters,
            });

            if (!response.success) {
                set({
                    tenders: [],
                    totalCount: 0,
                    totalPages: 1,
                    currentPage: page,
                    error: response.message || "Unable to load tenders.",
                });

                return;
            }

            const totalCount = response.totalCount ?? 0;

            set({
                tenders: response.data ?? [],
                totalCount,
                totalPages: Math.max(1, Math.ceil(totalCount / limit)),
                currentPage: page,
                error: null,
            });
        } 
        catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to load tenders right now.";

            set({
                currentPage: page,
                tenders: [],
                totalCount: 0,
                totalPages: 1,
                error: message,
            });
        } 
        finally {
            set({
                loading: false,
                refresh: false,
            });
        }
    },
}));
