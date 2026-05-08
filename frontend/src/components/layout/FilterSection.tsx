import { useEffect, useState } from "react";
import { useTender } from "../../context/tenderContext";
import type { TenderFilters } from "../../context/tenderContext";

const orgOptions = ["Railways", "PWD", "Defence", "Oil", "Municipal"];
const stateOptions = ["Rajasthan", "Maharashtra", "UP", "Tamil Nadu"];

export const FilterSection = () => {
    const {
        tenderFilters,
        setTenderFilters,
        fetchTenders,
        setCurrentPage
    } = useTender();

    const [tempFilters, setTempFilters] = useState<TenderFilters>(tenderFilters);

    const [openDialog, setOpenDialog] = useState<
        "org" | "state" | "amount" | null
    >(null);

    useEffect(() => {
        setTempFilters(tenderFilters);
    }, [tenderFilters]);

    const applyFilters = async () => {
        setTenderFilters(tempFilters);

        setCurrentPage(1);

        await fetchTenders(false, tempFilters);

        setOpenDialog(null);
    };

    const toggleSelect = (
        type: "organization" | "state",
        value: string
    ) => {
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

    const selectAll = (
        type: "organization" | "state",
        options: string[]
    ) => {
        setTempFilters(prev => ({
            ...prev,
            [type]:
                prev[type].length === options.length
                    ? []
                    : options,
        }));
    };

    const resetFilters = async () => {
        const reset: TenderFilters = {
            organization: [],
            state: [],
            minAmount: null,
            maxAmount: null,
            dateType: "",
        };

        setTempFilters(reset);
        setTenderFilters(reset);

        setCurrentPage(1);

        await fetchTenders(false, reset);
    };

    const removeFilter = async (
        type: string | null,
        value?: string
    ) => {
        let updatedFilters: TenderFilters = tenderFilters;

        if (type === "organization" || type === "state") {
            updatedFilters = {
                ...tenderFilters,
                [type]: tenderFilters[
                    type as "organization" | "state"
                ].filter(v => v !== value),
            };
        }

        if (type === "dateType") {
            updatedFilters = {
                ...tenderFilters,
                dateType: "",
            };
        }

        setTenderFilters(updatedFilters);
        setTempFilters(updatedFilters);

        setCurrentPage(1);

        await fetchTenders(false, updatedFilters);
    };

    const handleClear = () => {
        if (openDialog === "org") {
            setTempFilters(prev => ({
                ...prev,
                organization: [],
            }));
        }

        if (openDialog === "state") {
            setTempFilters(prev => ({
                ...prev,
                state: [],
            }));
        }

        if (openDialog === "amount") {
            setTempFilters(prev => ({
                ...prev,
                minAmount: null,
                maxAmount: null,
            }));
        }
    };

    const handleQuickFilter = async (
        value: "published" | "opening" | "closing"
    ) => {
        const updatedFilters: TenderFilters = {
            ...tenderFilters,
            dateType:
                tenderFilters.dateType === value
                    ? ""
                    : value,
        };

        setTenderFilters(updatedFilters);
        setTempFilters(updatedFilters);

        setCurrentPage(1);

        await fetchTenders(false, updatedFilters);
    };

    return (
        <section
            className="hidden lg:flex flex-col shrink-0 w-72 gap-3 sticky top-16 
            self-start h-[90vh] overflow-y-auto px-6 py-4 border-r-2 
            border-b-2 border-slate-200"
        >
            <h2 className="text-2xl font-semibold text-slate-700 mt-2">
                Filter By
            </h2>

            {(tenderFilters.organization.length > 0 ||
                tenderFilters.state.length > 0 ||
                tenderFilters.dateType ||
                tenderFilters.minAmount !== null ||
                tenderFilters.maxAmount !== null) && (
                <div>
                    <div className="flex justify-between items-center mb-2">
                        <p className="text-sm font-medium text-slate-600">
                            Active Filters
                        </p>

                        <button
                            onClick={resetFilters}
                            className="cursor-pointer text-xs text-red-500"
                        >
                            Clear All
                        </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {tenderFilters.organization.map(item => (
                            <span
                                key={item}
                                className="px-2 py-1 text-xs bg-blue-100 
                                text-blue-700 rounded-full cursor-pointer"
                                onClick={() =>
                                    removeFilter("organization", item)
                                }
                            >
                                {item} ✕
                            </span>
                        ))}

                        {tenderFilters.state.map(item => (
                            <span
                                key={item}
                                className="px-2 py-1 text-xs bg-green-100 
                                text-green-700 rounded-full cursor-pointer"
                                onClick={() =>
                                    removeFilter("state", item)
                                }
                            >
                                {item} ✕
                            </span>
                        ))}

                        {tenderFilters.dateType && (
                            <span
                                className="px-2 py-1 text-xs bg-purple-100 
                                text-purple-700 rounded-full cursor-pointer"
                                onClick={() =>
                                    removeFilter("dateType")
                                }
                            >
                                {tenderFilters.dateType} ✕
                            </span>
                        )}
                    </div>
                </div>
            )}

            <div>
                <label className="text-sm font-medium text-slate-600">
                    Organization
                </label>

                <button
                    onClick={() => setOpenDialog("org")}
                    className="mt-1 cursor-pointer w-full border 
                    border-slate-300 text-slate-700 px-3 py-2 
                    rounded-md text-sm text-left"
                >
                    {tenderFilters.organization.length > 0
                        ? `${tenderFilters.organization.length} selected`
                        : "Select organizations"}
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600">
                    State
                </label>

                <button
                    onClick={() => setOpenDialog("state")}
                    className="mt-1 w-full cursor-pointer border 
                    border-slate-300 text-slate-700 px-3 py-2 
                    rounded-md text-sm text-left"
                >
                    {tenderFilters.state.length > 0
                        ? `${tenderFilters.state.length} selected`
                        : "Select states"}
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600">
                    Amount (₹)
                </label>

                <button
                    onClick={() => setOpenDialog("amount")}
                    className="mt-1 w-full cursor-pointer border 
                    border-slate-300 text-slate-700 px-3 py-2 
                    rounded-md text-sm text-left"
                >
                    {tenderFilters.minAmount !== null ||
                    tenderFilters.maxAmount !== null
                        ? `₹${tenderFilters.minAmount ?? 0} - ₹${
                              tenderFilters.maxAmount ?? "Any"
                          }`
                        : "Enter Amount"}
                </button>
            </div>

            <div>
                <label className="text-sm font-medium text-slate-600 mb-2 block">
                    Quick Filters
                </label>

                {(["published", "opening", "closing"] as const).map(
                    (val, i) => (
                        <label
                            key={i}
                            className="flex items-center cursor-pointer 
                            text-slate-700 gap-2 mb-2"
                        >
                            <input
                                type="checkbox"
                                checked={tenderFilters.dateType === val}
                                onChange={() =>
                                    handleQuickFilter(val)
                                }
                                className="w-4 h-4 cursor-pointer"
                            />

                            <span className="text-sm capitalize">
                                {val} today
                            </span>
                        </label>
                    )
                )}
            </div>

            {openDialog && (
                <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white space-y-3 w-100 rounded-xl py-4 px-8">
                        <h3 className="font-semibold text-slate-700 uppercase">
                            Select {openDialog}
                        </h3>

                        <div className="h-40 text-slate-700 overflow-y-auto">
                            {(openDialog === "org" ||
                                openDialog === "state") && (
                                <div className="grid grid-cols-3 gap-3">
                                    <label>
                                        <input
                                            type="checkbox"
                                            checked={
                                                openDialog === "org"
                                                    ? tempFilters
                                                          .organization
                                                          .length ===
                                                      orgOptions.length
                                                    : tempFilters.state
                                                          .length ===
                                                      stateOptions.length
                                            }
                                            onChange={() =>
                                                selectAll(
                                                    openDialog === "org"
                                                        ? "organization"
                                                        : "state",
                                                    openDialog === "org"
                                                        ? orgOptions
                                                        : stateOptions
                                                )
                                            }
                                        />{" "}
                                        All
                                    </label>

                                    {(openDialog === "org"
                                        ? orgOptions
                                        : stateOptions
                                    ).map(item => (
                                        <label key={item}>
                                            <input
                                                type="checkbox"
                                                checked={
                                                    openDialog === "org"
                                                        ? tempFilters.organization.includes(
                                                              item
                                                          )
                                                        : tempFilters.state.includes(
                                                              item
                                                          )
                                                }
                                                onChange={() =>
                                                    toggleSelect(
                                                        openDialog === "org"
                                                            ? "organization"
                                                            : "state",
                                                        item
                                                    )
                                                }
                                            />{" "}
                                            {item}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {openDialog === "amount" && (
                                <div>
                                    <div className="flex flex-col gap-1 pb-3">
                                        <h2>
                                            Min Amount
                                        </h2>

                                        <input
                                            type="number"
                                            value={
                                                tempFilters.minAmount ?? ""
                                            }
                                            onChange={(e) =>
                                                setTempFilters(prev => ({
                                                    ...prev,
                                                    minAmount:
                                                        e.target.value
                                                            ? Number(
                                                                  e.target
                                                                      .value
                                                              )
                                                            : null,
                                                }))
                                            }
                                            placeholder="Min"
                                            className="outline-none 
                                            focus:ring-2 
                                            focus:ring-blue-400 
                                            rounded-lg border 
                                            border-slate-300 px-2 py-1 
                                            [appearance:textfield]
                                            [&::-webkit-outer-spin-button]:
                                            appearance-none 
                                            [&::-webkit-inner-spin-button]:
                                            appearance-none"
                                        />
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <h2>
                                            Max Amount
                                        </h2>

                                        <input
                                            type="number"
                                            value={
                                                tempFilters.maxAmount ?? ""
                                            }
                                            onChange={(e) =>
                                                setTempFilters(prev => ({
                                                    ...prev,
                                                    maxAmount:
                                                        e.target.value
                                                            ? Number(
                                                                  e.target
                                                                      .value
                                                              )
                                                            : null,
                                                }))
                                            }
                                            placeholder="Max"
                                            className="outline-none 
                                            focus:ring-2 
                                            focus:ring-blue-400 
                                            rounded-lg border 
                                            border-slate-300 px-2 py-1 
                                            [appearance:textfield]
                                            [&::-webkit-outer-spin-button]:
                                            appearance-none
                                            [&::-webkit-inner-spin-button]:
                                            appearance-none"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-4 mt-4 font-semibold">
                            <button
                                onClick={handleClear}
                                className="w-full rounded-lg py-1 
                                border-2 cursor-pointer border-slate-200"
                            >
                                Clear
                            </button>

                            <button
                                onClick={applyFilters}
                                className="w-full bg-blue-600 py-1 
                                text-white cursor-pointer rounded-lg"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};