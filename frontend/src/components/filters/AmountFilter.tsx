type AmountFilterProps = {
    minAmount: number | null;
    maxAmount: number | null;
    onChange: (value: {
        minAmount?: number | null;
        maxAmount?: number | null;
    }) => void;
};

export const AmountFilter = ({
    minAmount,
    maxAmount,
    onChange,
}: AmountFilterProps) => {
    return (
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
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 
                        text-sm outline-none transition focus:border-blue-400 focus:bg-white 
                        focus:ring-4 focus:ring-blue-100"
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
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 
                        text-sm outline-none transition focus:border-blue-400 focus:bg-white 
                        focus:ring-4 focus:ring-blue-100"
                />
            </div>
        </div>
    );
};