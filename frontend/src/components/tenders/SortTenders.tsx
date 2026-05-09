import { useEffect, useState } from "react";
import { useTender } from "../../context/tenderContext";
import { ChevronDown, RefreshCw } from "lucide-react";

export const SortTenders = () => {
    const { 
        currentPage,
        totalCount,
        refresh,
        setRefresh,
        sortFilters,
        setSortFilters,
        fetchTenders 
    } = useTender();

    const [showSortBy, setShowSortBy] = useState<boolean>(false);

    const start = (currentPage - 1) * 10 + 1;
    const end = Math.min(currentPage * 10, totalCount);

     useEffect(() => {
        fetchTenders(false);
    }, [sortFilters, currentPage]);

    const handleSort = (
    sortBy: "opening_date" | "closing_date",
    orderBy: "latest" | "oldest"
    ) => {
        setSortFilters({
            sortBy,
            orderBy,
        });
        setShowSortBy(false);
    };

    const getSortLabel = () => {
        if (sortFilters.sortBy === "opening_date" && sortFilters.orderBy === "latest") {
            return "Start Date: Latest";
        }
        if (sortFilters.sortBy === "opening_date" && sortFilters.orderBy === "oldest") {
            return "Start Date: Oldest";
        }
        if (sortFilters.sortBy === "closing_date" && sortFilters.orderBy === "latest") {
            return "End Date: Latest";
        }
        return "End Date: Oldest";
    };

    return (
        <div className="flex flex-col md:flex-row items-start md:items-end md:justify-between gap-2 px-3 py-2 
            mt-2 sm:mt-0">
            <p className="font-semibold text-slate-600">
                Showing <span className="text-green-600">{start} - {end}</span> of{" "} 
                <span className="text-blue-600">{totalCount}</span> tenders
            </p>

            <div className="w-full md:w-auto flex justify-between md:justify-center items-center gap-2">
                <div onClick={() => setShowSortBy(!showSortBy)} className="hover:relative text-gray-700 text-sm">
                    <div className=" flex justify-center items-center gap-1 px-4 py-2 text-[14px] font-semibold 
                        border border-slate-300 cursor-pointer rounded-lg bg-white">
                        {getSortLabel()}
                        <ChevronDown size={20} 
                            className={`transition duration-300 ${showSortBy ? "rotate-180" : ""}`}
                        />
                    </div>
                    
                    {showSortBy && (
                        <div className="absolute w-50 px-3 pb-3 bg-white border border-slate-200 rounded-xl 
                            shadow-lg shadow-slate-200 z-10">
                            <p className="text-slate-600 font-semibold pt-2 pb-1 px-1">
                                Sort By
                            </p>
                            <button  onClick={() => handleSort("opening_date", "latest")} 
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                Start Date: Latest
                            </button>

                            <button  onClick={() => handleSort("opening_date", "oldest")} 
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                Start Date: Oldest
                            </button>

                            <button  onClick={() => handleSort("closing_date", "latest")} 
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                End Date: Latest
                            </button>

                            <button  onClick={() => handleSort("closing_date", "oldest")}
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                End Date: Oldest
                            </button>
                        </div>
                    )}
                </div>
                <div className="relative group">
                    <RefreshCw size={24} onClick={() => {setRefresh(true); fetchTenders(true);}}
                        className={`text-green-500 cursor-pointer ${refresh ? "animate-spin" : ""}`}
                    />
                        <span className="absolute top-9 -right-5 px-3 py-2 bg-gray-900 text-white text-sm 
                            font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity 
                            whitespace-nowrap pointer-events-none">
                            Refresh
                        </span>
                </div>
            </div>
        </div>
    );
};