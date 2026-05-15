import type { TenderFilters } from "../../../types/tender";
import type { FilterOption } from "../../../services/filterOptionsApi";
import { AmountFilter } from "./AmountFilter";
import { OptionSelector } from "./OptionSelector";
import { type DialogType } from "./filterConfig";
import { X } from "lucide-react";

type FilterDialogProps = {
    openDialog: DialogType;
    tempFilters: TenderFilters;
    setTempFilters: React.Dispatch<React.SetStateAction<TenderFilters>>;
    onClose: () => void;
    amountError: string;
    setAmountError: React.Dispatch<React.SetStateAction<string>>;
    loadingOptions: boolean;
    optionsError: string;
    options: FilterOption[];
    onClear: () => void;
    onApply: () => void;
    onToggleSelect: (type: "state" | "department" | "category", value: string) => void;
    onSelectAll: (type: "state" | "department" | "category", options: string[]) => void;
};

export const FilterDialog = ({
    openDialog,
    tempFilters,
    setTempFilters,
    onClose,
    amountError,
    setAmountError,
    loadingOptions,
    optionsError,
    options,
    onClear,
    onApply,
    onToggleSelect,
    onSelectAll,
}: FilterDialogProps) => {
    if (!openDialog) return null;

    const isOptionDialog =
        openDialog === "state" ||
        openDialog === "department" ||
        openDialog === "category";

    const dialogTitle =
        openDialog === "state"
            ? "Select States"
            : openDialog === "department"
                ? "Select Departments"
                : openDialog === "category"
                    ? "Select Categories"
                    : "Enter Amount Range";

    const selectedValues =
        openDialog === "state"
            ? tempFilters.state
            : openDialog === "department"
                ? tempFilters.department
                : openDialog === "category"
                    ? tempFilters.category
                    : [];

    return (
        <>
            <div onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/50" />

            <div
                role="dialog"
                aria-modal="true"
                className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 
                    -translate-y-1/2 rounded-3xl border border-slate-200 bg-white px-4 py-4 shadow-2xl 
                    md:px-8"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">
                            {dialogTitle}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Click Apply to filter results using the selected options.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="flex size-9 cursor-pointer items-center justify-center rounded-full 
                            text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X className="size-5" />
                    </button>
                </div>

                <div className="border-b border-slate-200 py-2" />

                <div className="max-h-72 overflow-y-auto py-4 pr-1 text-slate-700 [&::-webkit-scrollbar]:w-1 
                    [&::-webkit-scrollbar]:md:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent
                    [&::-webkit-scrollbar-thumb]:bg-gradient-to-b [&::-webkit-scrollbar-thumb]:from-blue-600
                    [&::-webkit-scrollbar-thumb]:to-indigo-600 [&::-webkit-scrollbar-thumb]:rounded-full
                    hover:[&::-webkit-scrollbar-thumb]:to-indigo-700">
                    {loadingOptions && isOptionDialog && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-8 text-center">
                            <p className="text-sm font-semibold text-slate-500">
                                Loading options...
                            </p>
                        </div>
                    )}

                    {!loadingOptions && isOptionDialog && (
                        <OptionSelector
                            options={options}
                            selectedValues={selectedValues}
                            filterType={openDialog}
                            onToggle={onToggleSelect}
                            onSelectAll={onSelectAll}
                        />
                    )}

                    {openDialog === "amount" && (
                        <AmountFilter
                            minAmount={tempFilters.minAmount}
                            maxAmount={tempFilters.maxAmount}
                            error={amountError}
                            onChange={(value) => {
                                setAmountError("");

                                setTempFilters((prev) => ({
                                    ...prev,
                                    ...value,
                                }));
                            }}
                        />
                    )}
                </div>

                <div className="border-t border-slate-200 py-2" />

                <div className="flex gap-4 font-semibold">
                    <button
                        type="button"
                        onClick={onClear}
                        className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white py-2 
                            text-slate-600 transition-colors hover:bg-slate-50"
                    >
                        Clear
                    </button>

                    <button
                        type="button"
                        onClick={onApply}
                        className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 
                            py-2 text-white transition-all hover:to-indigo-700 active:scale-95"
                    >
                        Apply
                    </button>
                </div>
            </div>
            {optionsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {optionsError}
                </div>
            ) : null}
        </>
    );
};
