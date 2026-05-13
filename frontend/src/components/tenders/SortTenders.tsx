import { useState } from "react";
import { useTenderStore } from "../../store/useTenderStore";
import type { SortFilters } from "../../types/tender";
import { ChevronDown, RefreshCw, SlidersHorizontalIcon } from "lucide-react";
import { Tooltip } from "../ui/Tooltip";

export const SortTenders = () => {
    const fetchTenders = useTenderStore((state) => state.fetchTenders);
    const sortFilters = useTenderStore((state) => state.sortFilters);
    const setSortFilters = useTenderStore((state) => state.setSortFilters);
    const setOpenFilter = useTenderStore((state) => state.setOpenFilter); 
    const currentPage = useTenderStore((state) => state.currentPage);
    const setCurrentPage = useTenderStore((state) => state.setCurrentPage);
    const refresh = useTenderStore((state) => state.refresh);
    const setRefresh = useTenderStore((state) => state.setRefresh);
    const totalCount = useTenderStore((state) => state.totalCount);

    const [showSortBy, setShowSortBy] = useState<boolean>(false);

    const start = totalCount === 0 ? 0 : (currentPage - 1) * 10 + 1;
    const end = Math.min(currentPage * 10, totalCount);

    const handleSort = async (
        sortBy: SortFilters["sortBy"],
        orderBy: SortFilters["orderBy"]
    ) => {
        if (
            sortFilters.sortBy === sortBy &&
            sortFilters.orderBy === orderBy
        ) {
            setShowSortBy(false);
            return;
        }

        const updatedSortFilters = {
            sortBy,
            orderBy,
        };

        setSortFilters(updatedSortFilters);
        setCurrentPage(1);
        setShowSortBy(false);

        await fetchTenders({
            page: 1,
            sortFilters: updatedSortFilters,
        });
    };

    const handleRefresh = async () => {
        if (refresh) return;

        setRefresh(true);

        setTimeout(async () => {
            await fetchTenders({
                refresh: true,
                page: currentPage,
            });
        }, 600);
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
        <div className="flex flex-col md:flex-row items-start md:items-end md:justify-between gap-2 px-2 md:px-3
            mt-6 md:mt-4">
            {totalCount ? 
                <p className="md:text-lg font-semibold text-slate-600">
                    Showing{" "}
                    <span className="text-green-600">
                        {totalCount < 10 ? `${totalCount}` : `${start}-${end}`}
                    </span> 
                    {" "}of{" "} 
                    <span className="text-blue-600">
                        {totalCount}
                    </span>
                    {" "}tenders
                </p>
            :
                <div />}

            <div className="w-full md:w-auto flex justify-between md:justify-center items-center gap-2">
                <button
                    type="button"
                    onClick={() => setOpenFilter(true)} 
                    className="lg:hidden flex items-center bg-white border border-slate-300 px-2 py-1.5
                    rounded-lg text-slate-900 hover:text-blue-500 cursor-pointer">
                    <SlidersHorizontalIcon className="size-5"/>
                </button>
                <div className="flex gap-1">
                    <div className="hover:relative text-gray-700 text-sm">
                        <button 
                            type="button"
                            onClick={() => setShowSortBy(!showSortBy)}
                            className=" flex justify-center items-center gap-1 px-3 py-1.5 text-[14px] font-semibold 
                            border border-slate-300 cursor-pointer rounded-lg bg-white">
                            {getSortLabel()}
                            <ChevronDown 
                                size={20} 
                                className={`transition duration-300 ${showSortBy ? "rotate-180" : ""}`}
                            />
                        </button>
                        
                        {showSortBy && (
                            <div className="absolute w-50 px-3 pb-3 bg-white border border-slate-200 rounded-xl 
                                shadow-lg shadow-slate-200 z-10">
                                <p className="text-slate-600 font-semibold pt-2 pb-1 px-1">
                                    Sort By
                                </p>
                                <button 
                                    type="button"
                                    onClick={() => handleSort("opening_date", "latest")} 
                                    className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                    Start Date: Latest
                                </button>

                                <button 
                                    type="button"
                                    onClick={() => handleSort("opening_date", "oldest")} 
                                    className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                    Start Date: Oldest
                                </button>

                                <button 
                                    type="button"
                                    onClick={() => handleSort("closing_date", "latest")} 
                                    className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                    End Date: Latest
                                </button>

                                <button 
                                    type="button"
                                    onClick={() => handleSort("closing_date", "oldest")}
                                    className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-100">
                                    End Date: Oldest
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="relative group">
                        <button
                            type="button"
                            onClick={handleRefresh}
                            disabled={refresh}
                            aria-label="Refresh tenders"
                            className={`py-1 ${refresh ? "cursor-not-allowed" : "cursor-pointer"}`}
                        >
                            <RefreshCw
                                size={24}
                                className={`text-green-500 ${refresh ? "animate-spin" : ""}`}
                            />
                        </button>
                        <Tooltip text="Refresh" />
                    </div>
                </div>
            </div>
        </div>
    );
};
