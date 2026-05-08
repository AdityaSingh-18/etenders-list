import { useState } from "react";

const orgOptions = ["Railways", "PWD", "Defence", "Oil", "Municipal"];
const stateOptions = ["Rajasthan", "Maharashtra", "UP", "Tamil Nadu"];

export const FilterSection = () => {
    const [filters, setFilters] = useState({
        organization: [] as string[],
        state: [] as string[],
        minAmount: 0,
        maxAmount: 10000000,
        dateType: "",
    });

    const [tempFilters, setTempFilters] = useState(filters);

    const [openDialog, setOpenDialog] = useState<"org" | "state" | "amount" | null>(null);

    const toggleSelect = (type: "organization" | "state", value: string) => {
        setTempFilters(prev => {
            const exists = prev[type].includes(value);
            return {
                ...prev,
                [type]: exists
                    ? prev[type].filter(v => v !== value)
                    : [...prev[type], value],
            };
        });
    };

    const selectAll = (type: "organization" | "state", options: string[]) => {
        setTempFilters(prev => ({
            ...prev,
            [type]: prev[type].length === options.length ? [] : options,
        }));
    };

    const applyFilters = () => {
        setFilters(tempFilters);
        setOpenDialog(null);
    };

    const resetFilters = () => {
        const reset = {
            organization: [],
            state: [],
            minAmount: 0,
            maxAmount: 10000000,
            dateType: "",
        };
        setFilters(reset);
        setTempFilters(reset);
    };

    const removeFilter = (type: string, value?: string) => {
        setFilters(prev => {
            if (type === "organization" || type === "state") {
                return {
                    ...prev,
                    [type]: prev[type as "organization" | "state"].filter(v => v !== value),
                };
            }
            if (type === "dateType")    return { ...prev, dateType: "" };
            return prev;
        });
    };

    return (
        <section className="hidden lg:flex flex-col shrink-0 w-72 gap-3 sticky top-16 self-start 
            h-[90vh] overflow-y-auto px-6 py-4 border-r-2 border-b-2 border-slate-200">
            <h2 className="text-2xl font-semibold text-slate-700 mt-2">
                Filter By
            </h2>

            {(filters.organization.length > 0 ||
            filters.state.length > 0 ||
            filters.dateType ||
            filters.minAmount > 0 ||
            filters.maxAmount < 10000000) && (
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-slate-600">Active Filters</p>
                        <button onClick={resetFilters} className="cursor-pointer text-xs text-red-500">
                            Clear All
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filters.organization.map(item => (
                            <span key={item} className="px-2 py-1 text-xs bg-blue-100 text-blue-700 
                                rounded-full cursor-pointer"
                                onClick={() => removeFilter("organization", item)}>
                                {item} ✕
                            </span>
                        ))}

                        {filters.state.map(item => (
                            <span key={item} className="px-2 py-1 text-xs bg-green-100 text-green-700 
                                rounded-full cursor-pointer"
                                onClick={() => removeFilter("state", item)}>
                                {item} ✕
                            </span>
                        ))}

                        {filters.dateType && (
                            <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full 
                                cursor-pointer"
                                onClick={() => removeFilter("dateType")}>
                                {filters.dateType} ✕
                            </span>
                        )}
                    </div>
                </div>
            )}

            <div>
                <label className="text-sm font-medium text-slate-600">
                    Organization
                </label>
                <button onClick={() => {setTempFilters(filters); setOpenDialog("org");}}
                    className="mt-1 cursor-pointer w-full border border-slate-300 text-slate-700 px-3 py-2 
                        rounded-md text-sm text-left"
                >
                    {filters.organization.length > 0
                        ? `${filters.organization.length} selected`
                        : "Select organizations"}
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600">
                    State
                </label>
                <button onClick={() => {setTempFilters(filters); setOpenDialog("state");}}
                    className="mt-1 w-full cursor-pointer border border-slate-300 text-slate-700 px-3 py-2 
                        rounded-md text-sm text-left"
                >
                    {filters.state.length > 0
                        ? `${filters.state.length} selected`
                        : "Select states"}
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600">
                    Amount (₹)
                </label>
                <button onClick={() => {setTempFilters(filters); setOpenDialog("amount");}}
                    className="mt-1 w-full cursor-pointer border border-slate-300 text-slate-700 px-3 py-2 
                        rounded-md text-sm text-left"
                >
                    Enter Amount
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600 mb-2 block">
                    Quick Filters
                </label>

                {["closing", "published", "opened"].map((val, i) => (
                    <label key={i} className="flex items-center cursor-pointer text-slate-700 gap-2 mb-2">
                        <input
                            type="checkbox"
                            checked={filters.dateType === val}
                            onChange={() =>
                                setFilters({
                                    ...filters,
                                    dateType: filters.dateType === val ? "" : val
                                })
                            }
                            className="w-4 h-4 cursor-pointer"
                        />

                        <span className="text-sm capitalize">
                            {val} today
                        </span>
                    </label>
                ))}
            </div>

            <div className="flex gap-2">
                <button onClick={() => setFilters(tempFilters)} className="w-full py-2 bg-blue-600 border-2 
                    border-slate-300 font-semibold text-white cursor-pointer rounded-lg text-sm"
                >
                    Apply
                </button>

                <button onClick={resetFilters} className="w-full py-2 border-2 border-slate-300 font-semibold 
                    rounded-lg cursor-pointer text-sm"
                >
                    Reset
                </button>
            </div>

            {openDialog && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
                    <div className="bg-white space-y-3 w-100 rounded-xl py-4 px-8">
                        <h3 className="font-semibold capitalize">
                            Select {openDialog}
                        </h3>

                        <div className="h-40 text-slate-700">
                            {(openDialog === "org" || openDialog === "state") && (
                                <div className="grid grid-cols-3 gap-3">
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={
                                                openDialog === "org"
                                                    ? tempFilters.organization.length === orgOptions.length
                                                    : tempFilters.state.length === stateOptions.length
                                            }
                                            onChange={() =>
                                                selectAll(
                                                    openDialog === "org" ? "organization" : "state",
                                                    openDialog === "org" ? orgOptions : stateOptions
                                                )
                                            }
                                        /> All
                                    </label>
                                    {(openDialog === "org" ? orgOptions : stateOptions).map(item => (
                                        <label key={item}>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    openDialog === "org"
                                                        ? tempFilters.organization.includes(item)
                                                        : tempFilters.state.includes(item)
                                                }
                                                onChange={() =>
                                                    toggleSelect(
                                                        openDialog === "org" ? "organization" : "state",
                                                        item
                                                    )
                                                }
                                            /> {item}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {openDialog === "amount" && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="flex flex-col gap-1">
                                        <h2>
                                            Min Amount
                                        </h2>
                                        <input
                                            type="number"
                                            value={tempFilters.minAmount}
                                            onChange={(e) =>
                                                setTempFilters({
                                                    ...tempFilters,
                                                    minAmount: Number(e.target.value)
                                                })
                                            }
                                            placeholder="Min"
                                            className="rounded-lg border-2 border-slate-300 px-2 py-1"
                                        />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h2>
                                            Min Amount
                                        </h2>
                                        <input
                                            type="number"
                                            value={tempFilters.maxAmount}
                                            onChange={(e) =>
                                                setTempFilters({
                                                    ...tempFilters,
                                                    maxAmount: Number(e.target.value)
                                                })
                                            }
                                            placeholder="Max"
                                            className="rounded-lg border-2 border-slate-300 px-2 py-1"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-4 mt-4 font-semibold">
                            <button onClick={() => setOpenDialog(null)} className="w-full rounded-lg py-1 
                                border-2 cursor-pointer border-slate-200">
                                Cancel
                            </button>
                            <button onClick={applyFilters} className="w-full bg-blue-600 py-1 text-white 
                                cursor-pointer rounded-lg">
                                Apply
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};