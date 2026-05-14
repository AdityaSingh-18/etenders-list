import type { FilterOption } from "../../../services/filterOptionsApi";

type OptionSelectorProps = {
    options: FilterOption[];
    selectedValues: string[];
    filterType: "state" | "department" | "category";
    onToggle: (type: "state" | "department" | "category", value: string) => void;
    onSelectAll: (type: "state" | "department" | "category", options: string[]) => void;
};

export const OptionSelector = ({
    options,
    selectedValues,
    filterType,
    onToggle,
    onSelectAll,
}: OptionSelectorProps) => {

    const optionNames = options.map((item) => item.name);
    const allSelected = optionNames.length > 0 && selectedValues.length === options.length;

    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 
                    text-sm font-semibold transition-colors
                    ${allSelected
                        ? "border-blue-100 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
            >
                <span>
                    Select All
                </span>

                <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={() => onSelectAll(filterType, optionNames)}
                    className="size-4 cursor-pointer accent-blue-600"
                />
            </label>

            {options.map((item) => {
                const checked = selectedValues.includes(item.name);

                return (
                    <label
                        key={item.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl 
                            border px-4 py-3 text-sm font-semibold transition-colors capitalize
                            ${checked
                                ? "border-blue-200 bg-blue-50 text-blue-700"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                    >
                        <div className="flex items-center gap-1">
                            <h3>
                                {item.name}
                            </h3>

                            <p className={`rounded-full px-2 py-1 text-xs font-semibold
                                ${checked
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-slate-100 text-slate-500"
                                }`
                            }>
                                {item.tender_count}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                            <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => onToggle(filterType, item.name)}
                                className="size-4 cursor-pointer accent-blue-600"
                            />
                        </div>
                    </label>
                );
            })}
        </div>
    );
};
