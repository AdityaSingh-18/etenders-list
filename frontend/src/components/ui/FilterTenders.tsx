import { useState } from "react";
import { useTender } from "../../context/tenderContext";
import { ChevronDown, RotateCw } from "lucide-react";

type Props = {
    sortBy: "start_date" | "end_date";
    orderBy: "latest" | "oldest";
    onChange: (
        sortBy: "start_date" | "end_date",
        orderBy: "latest" | "oldest"
    ) => void;
};

export const FilterTenders = ({ sortBy, orderBy, onChange }: Props) => {
    const { currentTender, currentPage, totalCount, refresh, setRefresh, fetchTenders } = useTender();
    const [showFilters, setShowFilters] = useState(false);

    const start = (currentPage[currentTender] - 1) * 10 + 1;
    const end = Math.min(currentPage[currentTender] * 10, totalCount[currentTender]);

    const getLabel = () => {
        if (sortBy === "start_date" && orderBy === "latest") return "Start Date: Latest";
        if (sortBy === "start_date" && orderBy === "oldest") return "Start Date: Oldest";
        if (sortBy === "end_date" && orderBy === "latest") return "End Date: Latest";
        if (sortBy === "end_date" && orderBy === "oldest") return "End Date: Oldest";
    };

    return (
        <div className="flex justify-between items-end mx-4 mb-2">
            <p className="font-semibold text-slate-600">
                Showing{" "}
                <span className="text-green-600">
                    {start}-{end}
                </span>{" "}
                of{" "}
                <span className="text-blue-600">
                    {totalCount[currentTender]}
                </span>{" "}
                tenders
            </p>

            <div className="flex justify-center items-center gap-2">
                <div
                    onMouseEnter={() => setShowFilters(true)}
                    onMouseLeave={() => setShowFilters(false)}
                    className="relative text-gray-700 text-sm"
                >
                    <div className="flex justify-center items-center gap-1 px-3 py-2 font-medium border border-slate-300 cursor-pointer rounded-lg bg-white hover:bg-slate-100">
                        {getLabel()}
                        <ChevronDown size={20} className={`transition duration-400 ${showFilters ? "rotate-180" : ""}`}/>
                    </div>
                    
                    {showFilters && (
                        <div className="absolute right-0 w-40 px-3 py-2 bg-white border border-slate-200 rounded-lg shadow-md z-10">
                            <button
                                onClick={() => onChange("start_date", "latest")}
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                Start Date: Latest
                            </button>

                            <button
                                onClick={() => onChange("start_date", "oldest")}
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                Start Date: Oldest
                            </button>

                            <button
                                onClick={() => onChange("end_date", "latest")}
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                End Date: Latest
                            </button>

                            <button
                                onClick={() => onChange("end_date", "oldest")}
                                className="w-full text-left p-2 rounded-md cursor-pointer hover:bg-slate-200"
                            >
                                End Date: Oldest
                            </button>
                        </div>
                    )}
                </div>
                <div className="relative group">
                    <RotateCw
                        size={20}
                        onClick={() => {
                        setRefresh(true);
                        fetchTenders(true);
                        }}
                        className={`text-blue-500 cursor-pointer ${
                        refresh ? "animate-spin [animation-duration:0.4s]" : ""
                        }`}
                    />
                    
                    <span className="absolute top-8 left-1/2 -translate-x-1/2 p-2 bg-slate-100 text-slate-700 border border-slate-300 text-sm scale-0 group-hover:scale-100 transition rounded">
                        Refresh
                    </span>
                </div>
            </div>
        </div>
    );
};