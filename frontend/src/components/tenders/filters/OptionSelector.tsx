type OptionSelectorProps = {
    options: string[];
    selectedValues: string[];
    filterType: "organization" | "state";
    onToggle: (type: "organization" | "state", value: string) => void;
    onSelectAll: (type: "organization" | "state", options: string[]) => void;
};

export const OptionSelector = ({
    options,
    selectedValues,
    filterType,
    onToggle,
    onSelectAll,
}: OptionSelectorProps) => {
    const allSelected = selectedValues.length === options.length;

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
                    onChange={() => onSelectAll(filterType, options)}
                    className="size-4 cursor-pointer accent-blue-600"
                />
            </label>

            {options.map((item) => {
                const checked = selectedValues.includes(item);

                return (
                    <label
                        key={item}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 
                            text-sm font-semibold transition-colors
                            ${checked
                                ? "border-blue-200 bg-blue-50 text-blue-700"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                    >
                        <span>
                            {item}
                        </span>

                        <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => onToggle(filterType, item)}
                            className="size-4 cursor-pointer accent-blue-600"
                        />
                    </label>
                );
            })}
        </div>
    );
};