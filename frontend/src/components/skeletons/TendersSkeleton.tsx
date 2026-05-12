export const SimpleSkeleton = () => {
    return (
        <div className="space-y-4 py-4">
            <div className="flex flex-col gap-2 px-3 md:flex-row md:items-end md:justify-between">
                <div className="h-5 w-52 animate-pulse rounded-md bg-slate-200" />

                <div className="h-10 w-44 animate-pulse rounded-lg bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <article
                        key={i}
                        className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg shadow-slate-200"
                    >
                        <div className="flex items-center justify-between gap-4 border-b-2 border-slate-200 px-3 pb-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="h-7 w-24 animate-pulse rounded-md bg-slate-200" />
                                <div className="h-7 w-20 animate-pulse rounded-md bg-slate-200" />
                            </div>

                            <div className="flex shrink-0 flex-col items-center gap-2">
                                <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                <div className="h-9 w-14 animate-pulse rounded-md bg-slate-200" />
                            </div>
                        </div>

                        <div className="flex flex-col space-y-4 px-3 pt-4">
                            <div className="space-y-2">
                                <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                <div className="h-5 w-full animate-pulse rounded-md bg-slate-200" />
                                <div className="h-5 w-[85%] animate-pulse rounded-md bg-slate-200" />
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="space-y-1">
                                    <div className="h-3 w-20 animate-pulse rounded-md bg-slate-200" />

                                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                                        <div className="h-4 w-[65%] animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-6 w-16 animate-pulse rounded-md bg-slate-200" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <div className="h-3 w-28 animate-pulse rounded-md bg-slate-200" />

                                    <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
                                        <div className="h-4 w-[65%] animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-6 w-16 animate-pulse rounded-md bg-slate-200" />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200 bg-slate-100 p-4">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <div className="space-y-2">
                                        <div className="h-3 w-20 animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-5 w-28 animate-pulse rounded-md bg-slate-200" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="h-3 w-20 animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-5 w-24 animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="h-3 w-20 animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-5 w-24 animate-pulse rounded-md bg-slate-200" />
                                        <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end pt-2">
                                <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200 sm:w-32" />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};
