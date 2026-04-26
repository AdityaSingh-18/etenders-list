import { createContext, useContext, useState } from "react";

type Tender = "gem" | "etenders" | "eproc";

type TenderContextType = {
    currentTender: Tender;
    setCurrentTender: React.Dispatch<React.SetStateAction<Tender>>;

    gemTenders: any[];
    setGemTenders: React.Dispatch<React.SetStateAction<any[]>>;

    etendersTenders: any[];
    setEtendersTenders: React.Dispatch<React.SetStateAction<any[]>>;

    eprocTenders: any[];
    setEprocTenders: React.Dispatch<React.SetStateAction<any[]>>;
};

const TenderContext = createContext<TenderContextType | undefined>(undefined);

export const TenderProvider = ({ children }: { children: React.ReactNode }) => {
    const [currentTender, setCurrentTender] = useState<Tender>("gem");

    const [gemTenders, setGemTenders] = useState<any[]>([]);
    const [etendersTenders, setEtendersTenders] = useState<any[]>([]);
    const [eprocTenders, setEprocTenders] = useState<any[]>([]);

    return (
        <TenderContext.Provider
            value={{
                currentTender,
                setCurrentTender,
                gemTenders,
                setGemTenders,
                etendersTenders,
                setEtendersTenders,
                eprocTenders,
                setEprocTenders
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