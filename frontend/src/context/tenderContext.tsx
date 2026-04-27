import { createContext, useContext, useState } from "react";

export type Tenders = "gem" | "central" | "rajasthan";

type TenderContextType = {
    currentTender: Tenders;
    setCurrentTender: React.Dispatch<React.SetStateAction<Tenders>>;

    tenders: Record<Tenders, any[]>;
    setTenders: React.Dispatch<
        React.SetStateAction<Record<Tenders, any[]>>
    >;

    loading: boolean;
    setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentTender, setCurrentTender] = useState<Tenders>("gem");

    const [loading, setLoading] = useState(true);

    const [tenders, setTenders] = useState<Record<Tenders, any[]>>({
        gem: [],
        central: [],
        rajasthan: []
    });

    return (
        <TenderContext.Provider
            value={{
                currentTender,
                setCurrentTender,
                tenders,
                setTenders,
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