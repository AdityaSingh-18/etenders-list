export const SimpleSkeleton = () => {
    return (
        <div className="space-y-4">
            <div className="mt-6 flex flex-col items-start gap-2 px-2 md:mt-4 md:flex-row md:items-end 
                md:justify-between md:px-3"
            >
                <div className="h-8 w-60 animate-pulse rounded-lg bg-slate-200" />

                <div className="flex w-full items-center justify-between gap-2 md:w-auto md:justify-center">
                    <div className="h-8 w-10 animate-pulse rounded-lg bg-slate-200 lg:hidden" />

                    <div className="flex gap-2">
                        <div className="h-8 w-40 animate-pulse rounded-lg bg-slate-200" />
                        <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <article
                        key={i}
                        className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white 
                            px-2 py-4 shadow-lg shadow-slate-200 md:p-4"
                    >
                        <div className="flex items-center justify-between gap-4 border-b-2 border-slate-200 
                            px-1 pb-2 md:px-3"
                        >
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="h-7 w-24 animate-pulse rounded-md bg-slate-100" />
                                <div className="h-7 w-20 animate-pulse rounded-md bg-slate-100" />
                            </div>

                            <div className="flex shrink-0 flex-col items-center gap-2">
                                <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                <div className="h-9 w-14 animate-pulse rounded-md bg-slate-200" />
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col space-y-4 px-2 pt-4 md:px-3">
                            <div className="space-y-2">
                                <div className="h-3 w-14 animate-pulse rounded-md bg-slate-200" />

                                <div className="h-5 w-full animate-pulse rounded-md bg-slate-200" />
                                <div className="h-5 w-[90%] animate-pulse rounded-md bg-slate-200" />
                                <div className="h-5 w-[70%] animate-pulse rounded-md bg-slate-200" />
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {[1, 2].map((item) => (
                                    <div key={item} className="space-y-1">
                                        <div className="h-3 w-24 animate-pulse rounded-md bg-slate-200" />

                                        <div className="flex items-center justify-between gap-3 rounded-lg 
                                            border border-slate-200 bg-slate-100 px-2 py-2 md:px-3"
                                        >
                                            <div className="h-4 w-[65%] animate-pulse rounded-md bg-slate-200" />

                                            <div className="h-6 w-14 animate-pulse rounded-md bg-slate-200" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div
                                className="rounded-xl border border-slate-200
                                bg-slate-100 px-4 py-3"
                            >
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    {[1, 2, 3].map((item) => (
                                        <div key={item} className="space-y-2">
                                            <div className="h-3 w-20 animate-pulse rounded-md bg-slate-200" />

                                            <div className="h-5 w-28 animate-pulse rounded-md bg-slate-200" />

                                            {item !== 1 && (
                                                <div className="h-3 w-16 animate-pulse rounded-md bg-slate-200" />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-auto flex items-center justify-end pt-2">
                                <div className="h-10 w-full animate-pulse rounded-lg bg-slate-200 sm:w-32" />
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};