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
            px-4 py-2 mb-2 bg-white rounded-xl border-2 border-slate-200">
            <p className="font-semibold text-slate-600">
                Showing <span className="text-green-600">{start} - {end}</span> of <span className="text-blue-600">{totalCount}</span> tenders
            </p>

            <div className="w-full md:w-auto flex justify-between md:justify-center items-center gap-2">
                <div
                    onMouseEnter={() => setShowFilters(true)}
                    onMouseLeave={() => setShowFilters(false)}
                    className="hover:relative text-gray-700 text-sm"
                >
                    <div className="flex justify-center items-center gap-1 px-4 py-2 text-[14px] font-medium border 
                        border-slate-300 cursor-pointer rounded-lg bg-white hover:bg-slate-100">
                        Start Date: Latest
                        <ChevronDown size={20} className={`transition duration-300 ${showFilters ? "rotate-180" : ""}`}/>
                    </div>
                    
                    {showFilters && (
                        <div className="absolute right-0 w-40 px-3 py-2 bg-white border border-slate-200 rounded-lg shadow-md shadow-slate-200 z-10">
                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                Start Date: Latest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                Start Date: Oldest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                End Date: Latest
                            </button>

                            <button
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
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
                    <span className="absolute top-9 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-100 text-slate-500 border border-slate-300 scale-0 group-hover:scale-100 transition rounded">
                        Refresh
                    </span>
                </div>
            </div>
        </div>
    );
};