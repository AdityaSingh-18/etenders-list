export const GemSkeleton = () => {
    return (
        <div className="flex flex-col gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
                <div
                    key={i}
                    className="animate-pulse rounded-2xl bg-white border px-8 py-6 shadow-md"
                    style={{ animationDelay: `${i * 80}ms` }}
                >
                    <div className="flex justify-between mb-4">
                        <div className="h-6 w-32 bg-slate-200 rounded" />
                        <div className="flex gap-2">
                            <div className="h-8 w-20 bg-slate-200 rounded" />
                            <div className="h-8 w-20 bg-slate-200 rounded" />
                        </div>
                    </div>

                    <div className="h-5 w-full bg-slate-200 rounded mb-2" />
                    <div className="h-5 w-3/4 bg-slate-200 rounded mb-4" />

                    <div className="grid grid-cols-3 gap-3">
                        <div className="h-4 bg-slate-200 rounded" />
                        <div className="h-4 bg-slate-200 rounded" />
                        <div className="h-4 bg-slate-200 rounded" />
                    </div>
                </div>
            ))}
        </div>
    );
};