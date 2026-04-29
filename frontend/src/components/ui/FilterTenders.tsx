import { useState, useRef, useEffect } from "react";
import { useTender } from "../../context/tenderContext";
import { ChevronDown, RefreshCw, SlidersHorizontal, ArrowUpDown } from "lucide-react";

type SortBy = "start_date" | "end_date";
type OrderBy = "latest" | "oldest";

type FilterOption = {
    sortBy: SortBy;
    orderBy: OrderBy;
    label: string;
};

type Props = {
    sortBy: SortBy;
    orderBy: OrderBy;
    onChange: (sortBy: SortBy, orderBy: OrderBy) => void;
};

const FILTER_OPTIONS: FilterOption[] = [
    { sortBy: "start_date", orderBy: "latest", label: "Start Date: Latest" },
    { sortBy: "start_date", orderBy: "oldest", label: "Start Date: Oldest" },
    { sortBy: "end_date",   orderBy: "latest", label: "End Date: Latest"   },
    { sortBy: "end_date",   orderBy: "oldest", label: "End Date: Oldest"   },
];

export const FilterTenders = ({ sortBy, orderBy, onChange }: Props) => {
    const {
        currentTender,
        currentPage,
        setCurrentPage,
        totalCount,
        refresh,
        setRefresh,
        fetchTenders,
    } = useTender();

    const [showFilters, setShowFilters] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const page   = currentPage[currentTender] ?? 1;
    const total  = totalCount[currentTender]  ?? 0;
    const start  = total === 0 ? 0 : (page - 1) * 10 + 1;
    const end    = Math.min(page * 10, total);

    const activeLabel =
        FILTER_OPTIONS.find(
            (o) => o.sortBy === sortBy && o.orderBy === orderBy
        )?.label ?? "Sort";

    /* close dropdown on outside click */
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setShowFilters(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const handleRefresh = async () => {
        if (refresh)     return;
        setRefresh(true);
        /* keep spinner for at least 600 ms so it feels intentional */
        setCurrentPage(prev => ({
            ...prev,
            [currentTender]: 1
        }));
        fetchTenders(true);
    };

    const handleSelect = (option: FilterOption) => {
        onChange(option.sortBy, option.orderBy);
        setShowFilters(false);
    };

    return (
        <div className="flex flex-wrap justify-between items-end gap-3 mx-4 mt-4">
            {/* ── Result count ── */}
            <div className="flex items-center gap-1.5 text-sm font-medium text-slate-500">
                <ArrowUpDown size={15} className="text-slate-400" />
                {total === 0 ? (
                    <span>No tenders found</span>
                ) : (
                    <>
                        Showing
                        <span className="font-semibold text-emerald-600">
                            {start}-{end}
                        </span>
                        of
                        <span className="font-semibold text-blue-600">{total}</span>
                        tenders
                    </>
                )}
            </div>

            {/* ── Controls ── */}
            <div className="flex items-center gap-2">
                {/* Sort dropdown */}
                <div ref={dropdownRef} className="relative">
                    <button
                        onClick={() => setShowFilters((v) => !v)}
                        aria-haspopup="listbox"
                        aria-expanded={showFilters}
                        className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium
                                   text-slate-700 bg-white border border-slate-300 rounded-lg
                                   shadow-sm hover:bg-slate-50 hover:border-slate-400
                                   focus:outline-none focus:ring-2 focus:ring-blue-400
                                   transition-all duration-150"
                    >
                        <SlidersHorizontal size={14} className="text-slate-400" />
                        {activeLabel}
                        <ChevronDown
                            size={15}
                            className={`text-slate-400 transition-transform duration-200 ${
                                showFilters ? "rotate-180" : ""
                            }`}
                        />
                    </button>

                    {/* Dropdown panel */}
                    <div
                        className={`absolute right-0 mt-1.5 w-48 bg-white border border-slate-200
                                    rounded-xl shadow-lg shadow-slate-200/70 z-20 overflow-hidden
                                    transition-all duration-200 origin-top-right
                                    ${showFilters
                                        ? "opacity-100 scale-100 translate-y-0"
                                        : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                                    }`}
                        role="listbox"
                    >
                        <div className="px-2 py-1.5">
                            <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                Sort by
                            </p>

                            {FILTER_OPTIONS.map((opt) => {
                                const isActive =
                                    opt.sortBy === sortBy && opt.orderBy === orderBy;
                                return (
                                    <button
                                        key={opt.label}
                                        role="option"
                                        aria-selected={isActive}
                                        onClick={() => handleSelect(opt)}
                                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg
                                                    text-sm transition-colors duration-100 cursor-pointer
                                                    ${isActive
                                                        ? "bg-blue-50 text-blue-700 font-semibold"
                                                        : "text-slate-600 hover:bg-slate-100"
                                                    }`}
                                    >
                                        {opt.label}
                                        {isActive && (
                                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Refresh button */}
                <div className="relative group">
                    <button
                        onClick={handleRefresh}
                        disabled={refresh}
                        aria-label="Refresh tenders"
                        className={`flex items-center justify-center w-9 h-9 rounded-lg border
                                    border-slate-300 bg-white shadow-sm transition-all duration-150
                                    focus:outline-none focus:ring-2 focus:ring-blue-400
                                    ${refresh
                                        ? "opacity-60 cursor-not-allowed"
                                        : "hover:bg-slate-50 hover:border-slate-400 cursor-pointer"
                                    }`}
                    >
                        <RefreshCw
                            size={16}
                            className={`text-blue-500 transition-transform
                                        ${refresh
                                            ? "animate-spin [animation-duration:0.7s]"
                                            : "group-hover:rotate-45 duration-300"
                                        }`}
                        />
                    </button>

                    {/* Tooltip */}
                    <span
                        className="pointer-events-none absolute top-11 left-1/2 -translate-x-1/2
                                   whitespace-nowrap rounded-md bg-slate-800 px-2 py-1 text-xs
                                   text-white opacity-0 group-hover:opacity-100
                                   transition-opacity duration-150 z-30"
                    >
                        Refresh
                        <span className="absolute -top-1 left-1/2 -translate-x-1/2
                                         border-4 border-transparent border-b-slate-800" />
                    </span>
                </div>
            </div>
        </div>
    );
};