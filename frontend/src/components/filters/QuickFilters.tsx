import { CalendarDays } from "lucide-react";
import type { QuickFilterType } from "./filterConfig";

type QuickFiltersProps = {
    value: "" | QuickFilterType;
    onChange: (value: QuickFilterType) => void;
};

const quickFilters: QuickFilterType[] = ["published", "opening", "closing"];

export const QuickFilters = ({ value, onChange }: QuickFiltersProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2 flex items-center gap-2">
                <CalendarDays className="size-4 text-purple-600" />

                <p className="text-sm font-semibold text-slate-700">
                    Quick Filters
                </p>
            </div>

            <div className="space-y-2">
                {quickFilters.map((filter) => (
                    <label
                        key={filter}
                        className="flex cursor-pointer items-center justify-between rounded-lg bg-white px-3 py-2 
                            text-slate-700 transition-colors hover:bg-purple-100"
                    >
                        <span className="text-sm font-semibold capitalize">
                            {filter} today
                        </span>

                        <input
                            type="checkbox"
                            checked={value === filter}
                            onChange={() => onChange(filter)}
                            className="size-4 cursor-pointer accent-purple-600"
                        />
                    </label>
                ))}
            </div>
        </div>
    );
};