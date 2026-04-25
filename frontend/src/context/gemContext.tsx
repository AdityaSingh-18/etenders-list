import { createContext, useContext, useState } from "react";

type GemContextType = {
    gemTenders: any[];
    setGemTenders: React.Dispatch<React.SetStateAction<any[]>>;
};

const GemContext = createContext<GemContextType | undefined>(undefined);

export const GemProvider = ({ children }: { children: React.ReactNode }) => {
    const [gemTenders, setGemTenders] = useState<any[]>([]);

    return (
        <GemContext.Provider value={{ gemTenders, setGemTenders }}>
            {children}
        </GemContext.Provider>
    );
};

export const useGem = () => {
    const context = useContext(GemContext);
    if (!context) {
        throw new Error("useGem must be used inside GemProvider");
    }
    return context;
};