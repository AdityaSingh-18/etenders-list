import type { Tender } from "../../types/tender";
import { RefreshCcw } from "lucide-react"

type LatestTendersTopProps = {
    tenders: Tender[];
    refreshing?: boolean;
    onRefresh?: () => void;
};

export const LatestTendersTop = ({
    tenders,
    refreshing = false,
    onRefresh,
}: LatestTendersTopProps) => {
    
    const handleRefresh = () => {
        if (refreshing) return;
        onRefresh?.();
    };

    return (
        <div className="flex justify-between items-center gap-3 text-lg px-2 md:px-4 pb-4">
            <h2 className="md:text-xl text-slate-600 font-semibold">
                Showing{" "}
                <span className="text-indigo-600">
                    {tenders.length}
                </span>
                {" "}latest tenders
            </h2>

            <div className="flex justify-between items-center gap-3">
                <button
                    type="button"
                    onClick={() => handleRefresh()} 
                    disabled={refreshing}
                    className={`hidden sm:flex justify-center items-center gap-1 group transition-all 
                    duration-200 font-semibold text-base cursor-pointer text-green-600 
                    ${refreshing ? "cursor-not-allowed opacity-75" : `active:scale-95`}`}>
                    Refresh
                    <RefreshCcw className={`size-5 ${refreshing ? "animate-spin" : ""}`} />
                </button>
            </div>
            <RefreshCcw 
                onClick={() => handleRefresh()} 
                className={`cursor-pointer text-green-600 sm:hidden size-5 
                ${refreshing ? "animate-spin cursor-not-allowed" : ``}`} 
            />
        </div>
    )
}
