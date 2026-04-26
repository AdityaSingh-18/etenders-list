import { useTender } from "../context/tenderContext";

export const RajasthanTendersCard = () => {
    const { currentTender, tenders } = useTender(); 
    
    const formatDateAndTime = (date?: string | null) => {
        if (!date)     return;
        return new Date(date).toLocaleString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        }).toUpperCase();
    };

    return (
        <>
            <h1 className="px-4 text-3xl font-semibold tracking-wide text-blue-500">
                Rajasthan Government Tenders
            </h1>
            <p className="px-4 py-1 italic text-slate-700">
                Latest tenders from Rajasthan eProcurement
            </p>
            <h2 className="mt-4 px-4 text-lg font-semibold text-slate-600">
                Latest Tenders
            </h2>
            <div className="flex flex-col overflow-y-auto my-3 gap-4">
                {tenders[currentTender].map((tender, i) => {
                    return(
                        <article key={i} className="rounded-2xl border border-slate-200 bg-white px-8 py-6 shadow-md">
                            <div className="w-[90%] flex justify-between">
                                <div className="w-[60%] space-y-1">
                                    <p className="text-sm font-medium text-slate-500">
                                        Title
                                    </p>
                                    <h2 className="text-slate-700 break-words whitespace-normal">
                                        {tender.title}
                                    </h2>
                                </div>

                                <div className="w-[30%] space-y-1">
                                    <p className="text-sm font-medium text-slate-500">
                                        Reference Number
                                    </p>
                                    <p className="text-sm text-slate-700 break-words whitespace-normal">
                                        {tender.reference_number}
                                    </p>
                                </div>
                            </div>
                            <div className="w-[90%] flex justify-between mt-3 pt-3 border-t border-slate-100">
                                <div className="w-[60%] space-y-1 text-sm">
                                    <p className="font-medium text-slate-600">
                                        Start Date
                                    </p>
                                    <p className="font-semibold text-green-500">
                                        {formatDateAndTime(tender.start_date)}
                                    </p>
                                </div>
                                
                                <div className="w-[30%] space-y-1 text-sm">
                                    <p className="font-medium text-slate-600">
                                        End Date
                                    </p>
                                    <p className="font-semibold text-red-500">
                                        {formatDateAndTime(tender.end_date)}
                                    </p>
                                </div>
                            </div>
                        </article>
                    )}
                )}
            </div>
        </>
    )
}
