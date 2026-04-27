export const GemSkeleton = () => {
    return (
        <>
            <div className="h-8 w-100 mx-4 bg-slate-200 rounded-md" />
            <div className="h-5 w-75 mx-4 my-2 bg-slate-200 rounded-md"/>
            <div className="h-4 w-30 mt-4 mx-4 bg-slate-200 rounded-md"/>
            <div className="flex flex-col gap-4 my-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div
                        key={i}
                        className="animate-pulse rounded-2xl bg-white border border-slate-200 px-8 py-6 shadow-md"
                        style={{ animationDelay: `${i * 80}ms` }}
                    >
                        <div className="flex justify-between mb-4">
                            <div className="flex gap-2">
                                <div className="h-8 w-48 px-3 py-2 bg-slate-200 rounded" />
                                <div className="h-8 w-48 px-3 py-2 bg-slate-200 rounded" />
                            </div>
                            <div className="flex gap-2">
                                <div className="h-8 w-16 px-3 py-2 bg-slate-200 rounded-lg" />
                                <div className="h-8 w-16 px-3 py-2 bg-slate-200 rounded-lg" />
                            </div>
                        </div>

                        <div className="w-[90%] flex justify-between mb-4">
                            <div className="h-15 w-[50%] bg-slate-200 rounded" />
                            <div className="h-15 w-[35%] bg-slate-200 rounded" />
                        </div>

                        <div className="grid grid-cols-3 gap-3 pt-3">
                            <div className="h-8 bg-slate-200 rounded" />
                            <div className="h-8 bg-slate-200 rounded" />
                            <div className="h-8 bg-slate-200 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};