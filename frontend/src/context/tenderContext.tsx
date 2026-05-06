import axios from "axios";
import { createContext, useContext, useState } from "react";
// const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export type Tenders = "gem" | "central" | "rajasthan";

export type FilterTenders = {
    sortBy: "start_date" | "end_date";
    orderBy: "latest" | "oldest";
};

type TenderContextType = {
    sidebarOpen: boolean;
    setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;

    currentTender: Tenders;
    setCurrentTender: React.Dispatch<React.SetStateAction<Tenders>>;

    tenders: Record<Tenders, any[]>;
    setTenders: React.Dispatch<React.SetStateAction<Record<Tenders, any[]>>>;

    filterTenders: Record<Tenders, FilterTenders>;
    setFilterTenders: React.Dispatch<React.SetStateAction<Record<Tenders, FilterTenders>>>;

    currentPage: Record<Tenders, number>;
    setCurrentPage: React.Dispatch<React.SetStateAction<Record<Tenders, number>>>;

    totalPages: Record<Tenders, number>;
    setTotalPages: React.Dispatch<React.SetStateAction<Record<Tenders, number>>>;

    totalCount: Record<Tenders, number>;
    setTotalCount: React.Dispatch<React.SetStateAction<Record<Tenders, number>>>;

    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;

    refresh: boolean;
    setRefresh: React.Dispatch<React.SetStateAction<boolean>>;

    fetchTenders: (value: boolean) => Promise<void>;
};

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider = ({ children }: { children: React.ReactNode }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [currentTender, setCurrentTender] = useState<Tenders>("rajasthan");

    const [tenders, setTenders] = useState<Record<Tenders, any[]>>({
        gem: [],
        central: [],
        rajasthan: []
    });

    const [filterTenders, setFilterTenders] = useState<Record<Tenders, FilterTenders>>({
        gem: { sortBy: "start_date", orderBy: "latest" },
        central: { sortBy: "start_date", orderBy: "latest" },
        rajasthan: { sortBy: "start_date", orderBy: "latest" }
    });

    const [currentPage, setCurrentPage] = useState<Record<Tenders, number>>({
        gem: 1,
        central: 1,
        rajasthan: 1
    });

    const [totalPages, setTotalPages] = useState<Record<Tenders, number>>({
        gem: 1,
        central: 1,
        rajasthan: 1
    });

    const [totalCount, setTotalCount] = useState<Record<Tenders, number>>({
        gem: 0,
        central: 0,
        rajasthan: 0
    });

    const [loading, setLoading] = useState<boolean>(true);

    const [refresh, setRefresh] = useState<boolean>(false) 

    const fetchTenders = async (refresh: boolean) => {
        try {
            if(!refresh)     setLoading(true);

            const { sortBy, orderBy } = filterTenders[currentTender];

            const [res] = await Promise.all([
                axios.get(`http://${window.location.hostname}:3000/api/${currentTender}-tenders`, {
                    params: { 
                        page: currentPage[currentTender],
                        sortBy,
                        orderBy
                    }
                }),
                new Promise(resolve => setTimeout(resolve, 500))
            ]);

            const limit = 10;

            setTenders(prev => ({
                ...prev,
                [currentTender]: res.data.data
            }));

            setTotalPages(prev => ({
                ...prev,
                [currentTender]: Math.ceil(res.data.totalCount / limit)
            }));

            setTotalCount(prev => ({
                ...prev,
                [currentTender]: res.data.totalCount
            }));
        } 
        catch {
            setTenders(prev => ({
                ...prev,
                [currentTender]: []
            }));
        } 
        finally {
            setRefresh(false);
            setLoading(false);
        }
    };

    return (
        <TenderContext.Provider
            value={{
                sidebarOpen,
                setSidebarOpen,
                currentTender,
                setCurrentTender,
                tenders,
                setTenders,
                filterTenders,
                setFilterTenders,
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
                fetchTenders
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