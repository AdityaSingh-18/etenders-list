export const SimpleSkeleton = () => {
    return (
        <>
            <div className="h-8 w-110 mx-4 my-2 bg-slate-200 rounded-md" />
            <div className="h-6 w-75 mx-4 mb-8 bg-slate-200 rounded-md"/>
            <div className="flex flex-col gap-4 my-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="px-8 py-6 bg-white border border-slate-200 rounded-2xl shadow-md animate-pulse">
                        <div className="flex justify-between">
                            <div className="h-20 w-[50%] bg-slate-200 rounded" />
                            <div className="h-20 w-[40%] bg-slate-200 rounded" />
                        </div>
                        <div className="flex justify-between mt-4">
                            <div className="h-10 w-[50%] bg-slate-200 rounded" />
                            <div className="h-10 w-[40%] bg-slate-200 rounded" />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};