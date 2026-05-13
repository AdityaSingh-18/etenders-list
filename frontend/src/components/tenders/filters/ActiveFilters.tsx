import type { TenderFilters } from "../../../types/tender";
import type { RemovableFilterType } from "./filterConfig";
import { X } from "lucide-react";

type ActiveFiltersProps = {
    filters: TenderFilters;
    onClearAll: () => void;
    onRemove: (type: RemovableFilterType, value?: string) => void;
};

export const ActiveFilters = ({
    filters,
    onClearAll,
    onRemove,
}: ActiveFiltersProps) => {
    const hasActiveFilters =
        filters.state.length > 0 ||
        filters.department.length > 0 ||
        filters.category.length > 0 ||
        filters.dateType ||
        filters.minAmount !== null ||
        filters.maxAmount !== null;

    if (!hasActiveFilters) return null;

    return (
        <div className="rounded-xl border border-slate-200 bg-gray-100 p-3">
            <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-700">
                    Active Filters
                </p>

                <button
                    type="button"
                    onClick={onClearAll}
                    className="flex cursor-pointer items-center gap-1 rounded-md bg-red-100 px-2 py-1.5 
                        text-xs font-semibold text-red-500 transition-colors hover:bg-red-100"
                >
                    Clear All
                    <X size={14} className="shrink-0" />
                </button>
            </div>

            <div className="flex flex-wrap gap-2">

                {filters.state.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => onRemove("state", item)}
                        className="flex cursor-pointer items-center gap-1 rounded-md bg-green-100 px-2 py-1.5 
                            text-xs font-semibold text-green-600 capitalize transition-colors hover:bg-green-100"
                    >
                        {item}
                        <X size={14} className="shrink-0"/>
                    </button>
                ))}

                {filters.department.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => onRemove("department", item)}
                        className="flex cursor-pointer items-center gap-1 rounded-md bg-teal-100 px-2 py-1.5 
                            text-xs font-semibold text-teal-600 capitalize transition-colors hover:bg-teal-100"
                    >
                        {item}
                        <X size={14} className="shrink-0"/>
                    </button>
                ))}

                {filters.category.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => onRemove("category", item)}
                        className="flex cursor-pointer items-center gap-1 rounded-md bg-blue-100 px-2 py-1.5 
                            text-xs font-semibold text-blue-600 capitalize transition-colors hover:bg-blue-100"
                    >
                        {item}
                        <X size={14} className="shrink-0"/>
                    </button>
                ))}

                {filters.dateType && (
                    <button
                        type="button"
                        onClick={() => onRemove("dateType")}
                        className="flex cursor-pointer items-center gap-1 rounded-md bg-purple-100 px-2 py-1.5 
                            text-xs font-semibold text-purple-600 capitalize transition-colors hover:bg-purple-100"
                    >
                        {filters.dateType} today
                        <X size={14} className="shrink-0"/>
                    </button>
                )}

                {(filters.minAmount !== null || filters.maxAmount !== null) && (
                    <button
                        type="button"
                        onClick={() => onRemove("amount")}
                        className="flex cursor-pointer items-center gap-1 rounded-md bg-orange-100 px-2 py-1.5 
                            text-xs font-semibold text-orange-600 transition-colors hover:bg-orange-100"
                    >
                       `₹${filters.minAmount ?? 0} - ₹${filters.maxAmount ?? "Any"}`
                        <X size={14} className="shrink-0"/>
                    </button>
                )}
            </div>
        </div>
    );
};
