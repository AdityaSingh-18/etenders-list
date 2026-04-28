export const GemSkeleton = () => {
    return (
        <>
            <div className="h-9 w-100 mx-4 my-2 bg-slate-200 rounded-md" />
            <div className="h-6 w-75 mx-4 mb-5 bg-slate-200 rounded-md"/>

            <div className="flex justify-between items-end mx-3 mb-2">
                <div className="h-7 w-55 bg-slate-200 rounded-md"/>
                <div className="flex justify-center items-center gap-2">
                    <div className="h-8 w-40 bg-slate-200 rounded-md"/>
                    <div className="h-8 w-6 bg-slate-200 rounded-md"/>
                </div>
            </div>

            <div className="flex flex-col gap-4 my-2">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="px-8 py-6 bg-white border border-slate-200 rounded-2xl shadow-md animate-pulse">
                        <div className="flex justify-between mb-4">
                            <div className="flex gap-2">
                                <div className="h-9 w-48 px-3 py-2 bg-slate-200 rounded-lg" />
                                <div className="h-9 w-48 px-3 py-2 bg-slate-200 rounded-lg" />
                            </div>
                            
                            <div className="flex gap-2">
                                <div className="h-9 w-18 px-3 py-2 bg-slate-200 rounded-lg" />
                                <div className="h-9 w-18 px-3 py-2 bg-slate-200 rounded-lg" />
                            </div>
                        </div>

                        <div className="w-[90%] flex justify-between mb-5">
                            <div className="h-16 w-[50%] bg-slate-200 rounded-md" />
                            <div className="h-16 w-[35%] bg-slate-200 rounded-md" />
                        </div>

                        <div className="w-[86%] grid grid-cols-3 gap-3 pt-3">
                            <div className="h-10 bg-slate-200 rounded-md" />
                            <div className="h-10 bg-slate-200 rounded-md" />
                            <div className="h-10 bg-slate-200 rounded-md" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};