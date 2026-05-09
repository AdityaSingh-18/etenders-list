import { X } from "lucide-react";
import type { TenderFilters } from "../../context/tenderContext";
import { AmountFilter } from "./AmountFilter";
import { OptionSelector } from "./OptionSelector";
import { orgOptions, stateOptions, type DialogType } from "./filterConfig";

type FilterDialogProps = {
    openDialog: DialogType;
    tempFilters: TenderFilters;
    setTempFilters: React.Dispatch<React.SetStateAction<TenderFilters>>;
    onClose: () => void;
    amountError: string;
    setAmountError: React.Dispatch<React.SetStateAction<string>>;
    onClear: () => void;
    onApply: () => void;
    onToggleSelect: (type: "organization" | "state", value: string) => void;
    onSelectAll: (type: "organization" | "state", options: string[]) => void;
};

export const FilterDialog = ({
    openDialog,
    tempFilters,
    setTempFilters,
    onClose,
    amountError,
    setAmountError,
    onClear,
    onApply,
    onToggleSelect,
    onSelectAll,
}: FilterDialogProps) => {
    if (!openDialog) return null;

    const isOptionDialog = openDialog === "org" || openDialog === "state";

    const dialogTitle =
        openDialog === "org"
            ? "Select Organizations"
            : openDialog === "state"
                ? "Select States"
                : "Enter Amount Range";

    const options = openDialog === "org" ? orgOptions : stateOptions;
    const filterType = openDialog === "org" ? "organization" : "state";
    const selectedValues =
        openDialog === "org"
            ? tempFilters.organization
            : tempFilters.state;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/50 px-4">
            <div
                role="dialog"
                aria-modal="true"
                className="relative z-[10000] w-full max-w-lg rounded-3xl border border-slate-200 bg-white px-8 py-4"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">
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

                <div className="max-h-72 overflow-y-auto py-5 text-slate-700">
                    {isOptionDialog && (
                        <OptionSelector
                            options={options}
                            selectedValues={selectedValues}
                            filterType={filterType}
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
        </div>
    );
};