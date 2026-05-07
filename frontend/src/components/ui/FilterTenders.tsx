import { useState } from "react";
import { useTender } from "../../context/tenderContext";
import { ChevronDown, RefreshCw } from "lucide-react";

export const FilterTenders = () => {
    const { currentPage, totalCount, refresh, setRefresh, fetchTenders } = useTender();
    const [showFilters, setShowFilters] = useState(false);

    const start = 1;
    const end = Math.min(currentPage * 10, totalCount);

    return (
        <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-2 
            px-4 py-2">
            <p className="font-semibold text-slate-600">
                Showing <span className="text-green-600">{start} - {end}</span> of <span className="text-blue-600">{totalCount}</span> tenders
            </p>

            <div className="w-full md:w-auto flex justify-between md:justify-center items-center gap-2">
                <div
                    onMouseEnter={() => setShowFilters(true)}
                    onMouseLeave={() => setShowFilters(false)}
                    className="text-gray-700 text-sm"
                >
                    <div className="relative flex justify-center items-center gap-1 px-4 py-2 text-[14px] font-medium border 
                        border-slate-300 cursor-pointer rounded-lg bg-white">
                        Start Date: Latest
                        <ChevronDown size={20} className={`transition duration-300 ${showFilters ? "rotate-180" : ""}`}/>
                    </div>
                    
                    {showFilters && (
                        <div className="absolute w-50 p-3 mt-1 bg-white border border-slate-200 rounded-lg 
                            shadow-lg shadow-slate-200 z-10">
                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100"
                            >
                                Start Date: Latest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100"
                            >
                                Start Date: Oldest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100"
                            >
                                End Date: Latest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100"
                            >
                                End Date: Oldest
                            </button>
                        </div>
                    )}
                </div>
                <div className="relative group">
                    <RefreshCw size={24} onClick={() => {setRefresh(true); fetchTenders(true);}}
                        className={`text-blue-500 cursor-pointer ${refresh 
                            ? "animate-spin [animation-duration:0.8s]" : ""
                        }`}
                    />
                        <span className="absolute top-9 -right-5 px-3 py-2 bg-gray-900 text-white text-sm font-semibold rounded-lg 
                            opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            Refresh
                        </span>
                </div>
            </div>
        </div>
    );
};