type AmountFilterProps = {
    minAmount: number | null;
    maxAmount: number | null;
    error: string;
    onChange: (value: {
        minAmount?: number | null;
        maxAmount?: number | null;
    }) => void;
};

export const AmountFilter = ({
    minAmount,
    maxAmount,
    error,
    onChange,
}: AmountFilterProps) => {
    return (
        <div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                    <label className="text-sm font-semibold text-slate-700">
                        Min Amount
                    </label>

                    <input
                        type="number"
                        min={0}
                        value={minAmount ?? ""}
                        onChange={(e) =>
                            onChange({
                                minAmount: e.target.value ? Number(e.target.value) : null,
                            })
                        }
                        placeholder="Min amount"
                        className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm 
                            outline-none transition [appearance:textfield] 
                            [&::-webkit-inner-spin-button]:appearance-none 
                            [&::-webkit-outer-spin-button]:appearance-none
                            ${error
                                ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                                : "border-slate-200 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            }`}
                    />
                </div>

                <div>
                    <label className="text-sm font-semibold text-slate-700">
                        Max Amount
                    </label>

                    <input
                        type="number"
                        min={0}
                        value={maxAmount ?? ""}
                        onChange={(e) =>
                            onChange({
                                maxAmount: e.target.value ? Number(e.target.value) : null,
                            })
                        }
                        placeholder="Max amount"
                        className={`mt-1.5 w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm 
                            outline-none transition [appearance:textfield] 
                            [&::-webkit-inner-spin-button]:appearance-none 
                            [&::-webkit-outer-spin-button]:appearance-none
                            ${error
                                ? "border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-100"
                                : "border-slate-200 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                            }`}
                    />
                </div>
            </div>

            {error && (
                <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
};