import { useEffect, useState } from "react";
import { useTenderStore } from "../../../store/useTenderStore";
import type { TenderFilters } from "../../../types/tender";
import { ActiveFilters } from "./ActiveFilters";
import { FilterButton } from "./FilterButton";
import { FilterDialog } from "./FilterDialog";
import { QuickFilters } from "./QuickFilters";
import {
    defaultFilters,
    type DialogType,
    type QuickFilterType,
    type RemovableFilterType,
} from "./filterConfig";
import { Building2, IndianRupee, Layers3, MapPinned, X } from "lucide-react";
import {
    getCategoryOptions,
    getDepartmentOptions,
    getStateOptions,
    type FilterOption,
} from "../../../services/filterOptionsApi";

export const FilterSection = () => {
    const tenderFilters = useTenderStore((state) => state.tenderFilters);
    const setTenderFilters = useTenderStore((state) => state.setTenderFilters);

    const openFilter = useTenderStore((state) => state.openFilter);
    const setOpenFilter = useTenderStore((state) => state.setOpenFilter);

    const clearSearchQuery = useTenderStore((state) => state.clearSearchQuery);

    const fetchTenders = useTenderStore((state) => state.fetchTenders);

    const setCurrentPage = useTenderStore((state) => state.setCurrentPage);

    const [tempFilters, setTempFilters] = useState<TenderFilters>(tenderFilters);
    const [openDialog, setOpenDialog] = useState<DialogType>(null);
    const [amountError, setAmountError] = useState<string | null>("");
    const [optionsError, setOptionsError] = useState<string | null>("");

    const [departmentOptions, setDepartmentOptions] = useState<FilterOption[]>([]);
    const [stateOptions, setStateOptions] = useState<FilterOption[]>([]);
    const [categoryOptions, setCategoryOptions] = useState<FilterOption[]>([]);

    const [loadingOptions, setLoadingOptions] = useState(false);
    
    useEffect(() => {
        setTempFilters(tenderFilters);
    }, [tenderFilters]);

    const fetchOptionsByDialog = async (dialog: DialogType) => {
        if (!dialog || dialog === "amount") return;

        try {
            setLoadingOptions(true);

            if (dialog === "state") {
                const data = await getStateOptions();
                setStateOptions(data);
            }

            if (dialog === "department") {
                const data = await getDepartmentOptions();
                setDepartmentOptions(data);
            }

            if (dialog === "category") {
                const data = await getCategoryOptions();
                setCategoryOptions(data);
            }
        } 
        catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to load filter options right now.";

            setOptionsError(message);
        } 
        finally {
            setLoadingOptions(false);
        }
    };

    const fetchWithFilters = async (filters: TenderFilters) => {
        
        setCurrentPage(1);
        setTenderFilters(filters);
        setTempFilters(filters);
        clearSearchQuery();
        
        await fetchTenders({
            refresh: false,
            page: 1,
            tenderFilters: filters,
        });
    };

    const openFilterDialog = async (dialog: DialogType) => {
        const activeElement = document.activeElement as HTMLElement | null;
        activeElement?.blur();

        setAmountError("");
        setOptionsError("");
        setTempFilters(tenderFilters);
        setOpenDialog(dialog);

        await fetchOptionsByDialog(dialog);
    };

    const closeDialog = () => {
        setAmountError("");
        setOptionsError("");
        setTempFilters(tenderFilters);
        setOpenDialog(null);
    };

    const applyFilters = async () => {
        if (
            tempFilters.minAmount !== null &&
            tempFilters.maxAmount !== null &&
            tempFilters.minAmount > tempFilters.maxAmount
        ) {
            setAmountError("Max amount should be greater than min amount.");
            return;
        }

        setAmountError("");
        await fetchWithFilters(tempFilters);
        setOpenDialog(null);
    };

    const toggleSelect = (
        type: "state" | "department" | "category",
        value: string
    ) => {
        setTempFilters((prev) => {
            const exists = prev[type].includes(value);

            return {
                ...prev,
                [type]: exists
                    ? prev[type].filter((item) => item !== value)
                    : [...prev[type], value],
            };
        });
    };

    const selectAll = (
        type: "state" | "department" | "category",
        options: string[]
    ) => {
        setTempFilters((prev) => ({
            ...prev,
            [type]: prev[type].length === options.length ? [] : options,
        }));
    };

    const resetFilters = async () => {
        await fetchWithFilters(defaultFilters);
    };

    const removeFilter = async (
        type: RemovableFilterType,
        value?: string
    ) => {
        let updatedFilters: TenderFilters = tenderFilters;

        if (type === "state" || type === "department" || type === "category") {
            updatedFilters = {
                ...tenderFilters,
                [type]: tenderFilters[type].filter((item) => item !== value),
            };
        }

        if (type === "dateType") {
            updatedFilters = {
                ...tenderFilters,
                dateType: "",
            };
        }

        if (type === "amount") {
            updatedFilters = {
                ...tenderFilters,
                minAmount: null,
                maxAmount: null,
            };
        }

        await fetchWithFilters(updatedFilters);
    };

    const handleClear = () => {
        setAmountError("");

        if (openDialog === "state") {
            setTempFilters((prev) => ({
                ...prev,
                state: [],
            }));
        }

        if (openDialog === "department") {
            setTempFilters((prev) => ({
                ...prev,
                department: [],
            }));
        }

        if (openDialog === "category") {
            setTempFilters((prev) => ({
                ...prev,
                category: [],
            }));
        }

        if (openDialog === "amount") {
            setTempFilters((prev) => ({
                ...prev,
                minAmount: null,
                maxAmount: null,
            }));
        }
    };

    const handleQuickFilter = async (value: QuickFilterType) => {
        const updatedFilters: TenderFilters = {
            ...tenderFilters,
            dateType: tenderFilters.dateType === value ? "" : value,
        };

        await fetchWithFilters(updatedFilters);
    };

    const getCurrentOptions = () => {
        if (openDialog === "state")     return stateOptions;
        if (openDialog === "department")    return departmentOptions;
        if (openDialog === "category")  return categoryOptions;

        return [];
    };

    return (
        <>
            <section className="hidden lg:flex sticky top-16 z-50 h-[90vh] w-xs shrink-0 flex-col gap-4 
                self-start overflow-y-auto border-r border-slate-200 bg-white pr-3 pl-5 py-4 shadow-sm 
                [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:bg-gradient-to-b [&::-webkit-scrollbar-thumb]:from-blue-600
                [&::-webkit-scrollbar-thumb]:to-indigo-600 [&::-webkit-scrollbar-thumb]:rounded-full
                hover:[&::-webkit-scrollbar-thumb]:to-indigo-700"
            >
                <h2 className="text-2xl font-bold text-slate-700">
                    Filter By
                </h2>

                <ActiveFilters
                    filters={tenderFilters}
                    onClearAll={resetFilters}
                    onRemove={removeFilter}
                />

                <div className="space-y-3">

                    <FilterButton
                        title="State"
                        value={
                            tenderFilters.state.length > 0
                                ? `${tenderFilters.state.length} selected`
                                : "Select states"
                        }
                        icon={MapPinned}
                        color="orange"
                        onClick={() => openFilterDialog("state")}
                    />

                    <FilterButton
                        title="Department"
                        value={
                            tenderFilters.department.length > 0
                                ? `${tenderFilters.department.length} selected`
                                : "Select departments"
                        }
                        icon={Building2}
                        color="teal"
                        onClick={() => openFilterDialog("department")}
                    />

                    <FilterButton
                        title="Category"
                        value={
                            tenderFilters.category.length > 0
                                ? `${tenderFilters.category.length} selected`
                                : "Select categories"
                        }
                        icon={Layers3}
                        color="blue"
                        onClick={() => openFilterDialog("category")}
                    />

                    <FilterButton
                        title="Amount"
                        value={
                            tenderFilters.minAmount !== null || tenderFilters.maxAmount !== null
                                ? `₹${tenderFilters.minAmount ?? 0} - ₹${tenderFilters.maxAmount ?? "Any"}`
                                : "Enter amount range"
                        }
                        icon={IndianRupee}
                        color="green"
                        onClick={() => openFilterDialog("amount")}
                    />
                </div>

                <QuickFilters
                    value={tenderFilters.dateType}
                    onChange={handleQuickFilter}
                />

                <FilterDialog
                    openDialog={openDialog}
                    tempFilters={tempFilters}
                    setTempFilters={setTempFilters}
                    amountError={amountError}
                    setAmountError={setAmountError}
                    loadingOptions={loadingOptions}
                    optionsError={optionsError}
                    options={getCurrentOptions()}
                    onClose={closeDialog}
                    onClear={handleClear}
                    onApply={applyFilters}
                    onToggleSelect={toggleSelect}
                    onSelectAll={selectAll}
                />
            </section>
            {openFilter &&
                <>
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
                        onClick={() => setOpenFilter(false)}
                    />
                    <section className="lg:hidden fixed inset-x-0 bottom-0 z-50 mx-auto flex
                        h-[80vh] w-full max-w-lg flex-col rounded-t-3xl border
                        border-slate-200 bg-white shadow-xl">
                        <div className="flex min-h-0 flex-1 flex-col gap-4 pl-4 pt-4 pr-2"> 
                            <div className="flex justify-between items-center px-2">
                                <h2 className="text-2xl font-bold text-slate-700">
                                    Filter By
                                </h2>

                                <button
                                    onClick={() => setOpenFilter(false)} 
                                    className="rounded-full p-1 bg-blue-100 border border-blue-200 
                                    text-blue-500 cursor-pointer">
                                    <X className="size-4" />
                                </button>
                            </div>
                            <div className="space-y-3 min-h-0 flex-1 overflow-y-auto pr-2
                                [&::-webkit-scrollbar]:w-1.5
                                [&::-webkit-scrollbar-track]:bg-transparent 
                                [&::-webkit-scrollbar-thumb]:rounded-full
                                [&::-webkit-scrollbar-thumb]:bg-gradient-to-b 
                                [&::-webkit-scrollbar-thumb]:from-blue-600
                                [&::-webkit-scrollbar-thumb]:to-indigo-600 
                                hover:[&::-webkit-scrollbar-thumb]:to-indigo-700">
                                <ActiveFilters
                                    filters={tenderFilters}
                                    onClearAll={resetFilters}
                                    onRemove={removeFilter}
                                />

                                <div className="space-y-3">
                                    <FilterButton
                                        title="State"
                                        value={
                                            tenderFilters.state.length > 0
                                                ? `${tenderFilters.state.length} selected`
                                                : "Select states"
                                        }
                                        icon={MapPinned}
                                        color="orange"
                                        onClick={() => openFilterDialog("state")}
                                    />

                                    <FilterButton
                                        title="Department"
                                        value={
                                            tenderFilters.department.length > 0
                                                ? `${tenderFilters.department.length} selected`
                                                : "Select departments"
                                        }
                                        icon={Building2}
                                        color="teal"
                                        onClick={() => openFilterDialog("department")}
                                    />

                                    <FilterButton
                                        title="Category"
                                        value={
                                            tenderFilters.category.length > 0
                                                ? `${tenderFilters.category.length} selected`
                                                : "Select categories"
                                        }
                                        icon={Layers3}
                                        color="blue"
                                        onClick={() => openFilterDialog("category")}
                                    />

                                    <FilterButton
                                        title="Amount"
                                        value={
                                            tenderFilters.minAmount !== null || tenderFilters.maxAmount !== null
                                                ? `₹${tenderFilters.minAmount ?? 0} - ₹${tenderFilters.maxAmount ?? "Any"}`
                                                : "Enter amount range"
                                        }
                                        icon={IndianRupee}
                                        color="green"
                                        onClick={() => openFilterDialog("amount")}
                                    />
                                </div>

                                <QuickFilters
                                    value={tenderFilters.dateType}
                                    onChange={handleQuickFilter}
                                />

                                <FilterDialog
                                    openDialog={openDialog}
                                    tempFilters={tempFilters}
                                    setTempFilters={setTempFilters}
                                    amountError={amountError}
                                    setAmountError={setAmountError}
                                    loadingOptions={loadingOptions}
                                    optionsError={optionsError}
                                    options={getCurrentOptions()}
                                    onClose={closeDialog}
                                    onClear={handleClear}
                                    onApply={applyFilters}
                                    onToggleSelect={toggleSelect}
                                    onSelectAll={selectAll}
                                />
                            </div>
                        </div>
                    </section>
                </>
            }
        </>
    );
};
