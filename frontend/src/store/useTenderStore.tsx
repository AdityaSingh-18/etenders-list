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

    homeSearch: string,
    tenderSearch: string,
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
    
    setHomeSearch: (query: string) => void,
    setTenderSearch: (query: string) => void,
    setSearchQuery: (query: string) => void;
    
    setSortFilters: (filters: SortFilters) => void;
    setTenderFilters: (filters: TenderFilters) => void;

    handleQuickFilter: (value: string) => Promise<void>;

    setOpenFilter: (value:boolean) => void;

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

    homeSearch: "",
    tenderSearch: "",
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

    setHomeSearch: (query) => {
        set({ homeSearch: query});
    },

    setTenderSearch: (query) => {
        set({ tenderSearch: query});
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

    handleQuickFilter: async (value: QuickFilterType) => {
        const state = get();

        const updatedFilters: TenderFilters = {
            ...state.tenderFilters,
            dateType: value,
        };

        set({
            tenderFilters: updatedFilters,
        });

        await state.fetchTenders({
            refresh: false,
            page: 1,
            tenderFilters: updatedFilters,
        });
    },

    setOpenFilter: (value) => {
        set({ openFilter: value})
    },

    clearSearchQuery: () => {
        set({ searchQuery: "" });
    },

    clearFilters: () => {
        set({ tenderFilters: defaultTenderFilters });
    },

    fetchTenders: async (options) => {
        const state = get();

        const refresh = options?.refresh ?? false;
        const page = options?.page ?? state.currentPage;

        const tenderFilters =
            options?.tenderFilters ?? state.tenderFilters;

        const sortFilters =
            options?.sortFilters ?? state.sortFilters;

        const searchQuery =
            options?.searchQuery ?? state.searchQuery;

        try {
            if (refresh) {
                set({ refresh: true });
            } else {
                set({ loading: true });
            }

            const data = await getTenders({
                page,
                searchQuery,
                tenderFilters,
                sortFilters,
            });

            set({
                tenders: data.data ?? [],
                totalCount: data.totalCount ?? 0,
                totalPages: Math.ceil((data.totalCount ?? 0) / limit),
                currentPage: page,
            });
        } 
        catch {
            set({
                currentPage: page,
                tenders: [],
                totalCount: 0,
                totalPages: 1,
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
