import { RefreshCcw } from "lucide-react"
import { useTender } from "../../../context/tenderContext"

export const LatestTendersTop = () => {
    
    const { fetchTenders, refresh, setRefresh } = useTender();

    return (
        <div className="flex justify-between items-between gap-3 text-lg px-2 md:px-4 pb-4">
            <h2 className="md:text-xl text-slate-600 font-semibold">
                Showing{" "}<span className="text-indigo-500">10</span>{" "}latest tenders
            </h2>

            <div className="flex justify-between items-center gap-3">
                <button onClick={() => {setRefresh(true);fetchTenders(false)}} className={`hidden md:flex justify-center 
                    items-center gap-1 group transition-all duration-200 font-semibold text-sm md:text-base cursor-pointer
                    text-green-600 ${refresh ? "cursor-not-allowed opacity-75" : `active:scale-95`}`}>
                    Refresh
                    <RefreshCcw className={`size-5 ${refresh ? "animate-spin [animation-duration:0.8s]" : ""}`} 
                    />
                </button>
            </div>
            <RefreshCcw className="text-green-600 md:hidden size-5" />
        </div>
    )
}
