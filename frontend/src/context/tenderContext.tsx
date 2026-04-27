import { createContext, useContext, useState } from "react";

export type Tenders = "gem" | "central" | "rajasthan";

export type FilterTenders = {
    sortBy: "start_date" | "end_date";
    orderBy: "latest" | "oldest";
};

type TenderContextType = {
    currentTender: Tenders;
    setCurrentTender: React.Dispatch<React.SetStateAction<Tenders>>;

    tenders: Record<Tenders, any[]>;
    setTenders: React.Dispatch<
        React.SetStateAction<Record<Tenders, any[]>>
    >;

    filterTenders: Record<Tenders, FilterTenders>;
    setFilterTenders: React.Dispatch<
        React.SetStateAction<Record<Tenders, FilterTenders>>
    >;

    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentTender, setCurrentTender] = useState<Tenders>("gem");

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

    const [loading, setLoading] = useState(true);

    return (
        <TenderContext.Provider
            value={{
                currentTender,
                setCurrentTender,
                tenders,
                setTenders,
                filterTenders,
                setFilterTenders,
                loading,
                setLoading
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