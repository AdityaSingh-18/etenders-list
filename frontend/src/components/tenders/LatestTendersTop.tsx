import { RefreshCcw } from "lucide-react"
import { useTender } from "../../context/tenderContext"
import type { Tender } from "../../context/tenderContext"

type TendersCardProps = {
    tenders: Tender[];
};

export const LatestTendersTop = ({ tenders }: TendersCardProps) => {
    
    const { fetchTenders, refresh, setRefresh } = useTender();

    const handleRefresh = () => {
        if(refresh)     return;
        setRefresh(true); 
        fetchTenders(false)
    }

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
                    onClick={() => handleRefresh()} 
                    disabled={refresh}
                    className={`hidden sm:flex justify-center items-center gap-1 group transition-all 
                    duration-200 font-semibold text-base cursor-pointer text-green-600 
                    ${refresh ? "cursor-not-allowed opacity-75" : `active:scale-95`}`}>
                    Refresh
                    <RefreshCcw className={`size-5 ${refresh ? "animate-spin" : ""}`} />
                </button>
            </div>
            <RefreshCcw 
                onClick={() => handleRefresh()} 
                className={`cursor-pointer text-green-600 sm:hidden size-5 
                ${refresh ? "animate-spin cursor-not-allowed" : ``}`} 
            />
        </div>
    )
}
