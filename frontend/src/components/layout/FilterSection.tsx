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
            if (type === "dateType") return { ...prev, dateType: "" };
            return prev;
        });
    };

    const formatAmount = (num: number) =>
        num.toLocaleString("en-IN");

    return (
        <section className="ml-4 my-4 hidden md:flex flex-col shrink-0 w-72 sticky top-0 
            h-[calc(100vh-100px)] overflow-y-auto bg-white rounded-xl border-2 border-slate-200 px-6 py-3">
            <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2">
                    Filter By
                </h2>

                {(filters.organization.length > 0 ||
                filters.state.length > 0 ||
                filters.dateType ||
                filters.minAmount > 0 ||
                filters.maxAmount < 10000000) && (
                    <div className="mb-2">
                        <div className="flex justify-between items-center mb-2">
                            <p className="text-sm font-medium text-slate-600">Active Filters</p>
                            <button onClick={resetFilters} className="text-xs text-red-500">
                                Clear All
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {filters.organization.map(item => (
                                <span key={item} className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-full cursor-pointer"
                                    onClick={() => removeFilter("organization", item)}>
                                    {item} ✕
                                </span>
                            ))}

                            {filters.state.map(item => (
                                <span key={item} className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-full cursor-pointer"
                                    onClick={() => removeFilter("state", item)}>
                                    {item} ✕
                                </span>
                            ))}

                            {filters.dateType && (
                                <span className="px-2 py-1 text-xs bg-purple-100 text-purple-700 rounded-full cursor-pointer"
                                    onClick={() => removeFilter("dateType")}>
                                    {filters.dateType} ✕
                                </span>
                            )}
                        </div>
                    </div>
                )}

                <div className="mb-2">
                    <label className="text-sm font-medium text-slate-600">Organization</label>
                    <button
                        onClick={() => {
                            setTempFilters(filters);
                            setOpenDialog("org");
                        }}
                        className="mt-1 w-full border px-3 py-2 rounded-md text-sm text-left"
                    >
                        {filters.organization.length > 0
                            ? `${filters.organization.length} selected`
                            : "Select organizations"}
                    </button>
                </div>

                <div className="mb-2">
                    <label className="text-sm font-medium text-slate-600">State</label>
                    <button
                        onClick={() => {
                            setTempFilters(filters);
                            setOpenDialog("state");
                        }}
                        className="mt-1 w-full border px-3 py-2 rounded-md text-sm text-left"
                    >
                        {filters.state.length > 0
                            ? `${filters.state.length} selected`
                            : "Select states"}
                    </button>
                </div>

                <div className="mb-3">
                    <label className="text-sm font-medium text-slate-600">Amount (₹)</label>
                    <button
                        onClick={() => {
                            setTempFilters(filters);
                            setOpenDialog("amount");
                        }}
                        className="mt-1 w-full border px-3 py-2 rounded-md text-sm text-left"
                    >
                        ₹{formatAmount(filters.minAmount)} - ₹{formatAmount(filters.maxAmount)}
                    </button>
                </div>

                <div className="mb-3">
                    <label className="text-sm font-medium text-slate-600 mb-2 block">
                        Quick Filters
                    </label>

                    {["closing", "published", "opened"].map(val => (
                        <label
                            key={val}
                            className="flex items-center gap-2 cursor-pointer mb-2"
                        >
                            <input
                                type="checkbox"
                                checked={filters.dateType === val}
                                onChange={() =>
                                    setFilters({
                                        ...filters,
                                        dateType: filters.dateType === val ? "" : val
                                    })
                                }
                                className="w-4 h-4"
                            />

                            <span className="text-sm capitalize">{val} today</span>
                        </label>
                    ))}
                </div>

                <div className="mt-auto flex gap-2">
                    <button
                        onClick={() => setFilters(tempFilters)}
                        className="w-full py-2 bg-blue-600 text-white rounded-md text-sm"
                    >
                        Apply
                    </button>

                    <button
                        onClick={resetFilters}
                        className="w-full py-2 border rounded-md text-sm"
                    >
                        Reset
                    </button>
                </div>

                {openDialog && (
                    <div className="fixed inset-0 bg-black/40 flex z-[999] items-center justify-center">
                        <div className="bg-white w-80 rounded-xl p-4">

                            <h3 className="font-semibold mb-3 capitalize">
                                Select {openDialog}
                            </h3>

                            {(openDialog === "org" || openDialog === "state") && (
                                <>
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
                                        <label key={item} className="block">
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
                                </>
                            )}

                            {openDialog === "amount" && (
                                <div className="flex gap-2">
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
                                        className="w-1/2 border px-2 py-1"
                                    />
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
                                        className="w-1/2 border px-2 py-1"
                                    />
                                </div>
                            )}

                            <div className="flex gap-2 mt-4">
                                <button onClick={() => setOpenDialog(null)} className="w-full border py-2">
                                    Cancel
                                </button>
                                <button onClick={applyFilters} className="w-full bg-blue-600 text-white py-2">
                                    Apply
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
};