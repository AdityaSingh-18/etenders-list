import axios from "axios";
import { createContext, useCallback, useContext, useState } from "react";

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
    organization: string[];
    state: string[];
    minAmount: number | null;
    maxAmount: number | null;
    dateType: "published" | "opening" | "closing" | "";
};

type TenderContextType = {
    sidebarOpen: boolean;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

    tenders: Tender[];
    setTenders: React.Dispatch<React.SetStateAction<Tender[]>>;

    openDialog: "org" | "state" | "amount" | null;
    setOpenDialog: React.Dispatch<React.SetStateAction<"org" | "state" | "amount" | null>>;

    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;

    totalPages: number;
    setTotalPages: React.Dispatch<React.SetStateAction<number>>;

    totalCount: number;
    setTotalCount: React.Dispatch<React.SetStateAction<number>>;

    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;

    refresh: boolean;
    setRefresh: React.Dispatch<React.SetStateAction<boolean>>;

    sortFilters: SortFilters;
    setSortFilters: React.Dispatch<React.SetStateAction<SortFilters>>;

    tenderFilters: TenderFilters;
    setTenderFilters: React.Dispatch<React.SetStateAction<TenderFilters>>;

    fetchTenders: (refresh: boolean, customFilters?: TenderFilters) => Promise<void>;
};

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider = ({ children }: { children: React.ReactNode }) => {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    const [tenders, setTenders] = useState<Tender[]>([]);

    const [openDialog, setOpenDialog] = useState<"org" | "state" | "amount" | null>(null);

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState<number>(1);
    const [totalCount, setTotalCount] = useState<number>(0);

    const [loading, setLoading] = useState<boolean>(false);
    const [refresh, setRefresh] = useState<boolean>(false);

    const [sortFilters, setSortFilters] = useState<SortFilters>({
        sortBy: "opening_date",
        orderBy: "latest",
    });

    const [tenderFilters, setTenderFilters] = useState<TenderFilters>({
        organization: [],
        state: [],
        minAmount: null,
        maxAmount: null,
        dateType: "",
    });

    const fetchTenders = useCallback(async (refresh: boolean, tenderFilters?: TenderFilters) => {
        try {
            if (!refresh)   setLoading(true);

            const [res] = await Promise.all([
                axios.get(`http://${window.location.hostname}:3000/api/tenders`, {
                     params: {
                        page: currentPage,

                        sortBy: sortFilters.sortBy,
                        orderBy: sortFilters.orderBy,

                        organization: tenderFilters?.organization.join(","),
                        state: tenderFilters?.state.join(","),

                        minAmount: tenderFilters?.minAmount,
                        maxAmount: tenderFilters?.maxAmount,

                        dateType: tenderFilters?.dateType,
                    }
                }),
                new Promise(resolve => setTimeout(resolve, 500))
            ]);

            const limit = 10;

            setTenders(res.data.data);
            setTotalPages(Math.ceil(res.data.totalCount / limit));
            setTotalCount(res.data.totalCount);
        } 
        catch {
            setTenders([]);
        } 
        finally {
            setRefresh(false);
            setLoading(false);
        }
    }, []);

    return (
        <TenderContext.Provider
            value={{
                sidebarOpen,
                setSidebarOpen,
                tenders,
                setTenders,
                openDialog,
                setOpenDialog,
                currentPage,
                setCurrentPage,
                totalPages,
                setTotalPages,
                totalCount,
                setTotalCount,
                loading,
                setLoading,
                refresh,
                setRefresh,
                sortFilters,
                setSortFilters,
                tenderFilters,
                setTenderFilters,
                fetchTenders,
            }}
        >
            {children}
        </TenderContext.Provider>
    );
};

export const useTender = () => {
    const context = useContext(TenderContext);
    if (!context) {
        throw new Error("useTender must be used inside TenderProvider");
    }
    return context;
};
