import { useGem } from "../context/gemContext";

export const TenderCard = () => {
    const { gemTenders } = useGem();

    if (!Array.isArray(gemTenders))     return null; 
    
    const formatDateAndTime = (date?: string | null) => {
        if (!date)  return;
        return new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        }).format(new Date(date));
    };

    return (
        <div className="flex flex-col overflow-y-auto my-3 gap-4">
            {gemTenders.map((tender, i) => {
                return(
                    <article key={i} className="rounded-2xl border border-slate-200 bg-white px-10 py-8 shadow-md transition">
                        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                            <div className="w-[80%]">
                                <div className="mb-2 flex flex-wrap items-center gap-2">
                                    <span className="rounded-lg bg-blue-100 p-2 text-xs font-semibold text-blue-700">
                                        BID NO: {tender.bid_number}
                                    </span>

                                    {tender.ra_number && (
                                        <span className="rounded-lg bg-purple-100 p-2 text-xs font-semibold text-purple-700">
                                            RA NO: {tender.ra_number}
                                        </span>
                                    )}
                                </div>

                                <div className="grid grid-cols-12 gap-10">
                                    <div className="col-span-7 space-y-1">
                                        <p className="text-sm font-medium text-slate-600">
                                            Items
                                        </p>
                                        <h2 className="text-base font-semibold text-slate-700">
                                            {tender.title}
                                        </h2>
                                    </div>
                                    <div className="col-span-5 space-y-1">
                                        <p className="text-sm font-medium text-slate-600">
                                            Ministry and Department
                                        </p>
                                        <p className="text-sm text-slate-600">
                                            {tender.ministry_name} / {tender.department_name}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <a
                                    href={tender.bid_pdf}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                                >
                                    Bid PDF
                                </a>
                                {tender.ra_pdf && (
                                    <a
                                        href={tender.ra_pdf}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="rounded-lg bg-purple-500 px-4 py-2 text-sm font-semibold text-white hover:bg-purple-600"
                                    >
                                        RA PDF
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
                            <div className="space-y-1 text-sm">
                                <p className="font-medium text-slate-600">
                                    Quantity
                                </p>
                                <p className="font-semibold text-blue-500">
                                    {tender.quantity}
                                </p>
                            </div>

                            <div className="space-y-1 text-sm">
                                <p className="font-medium text-slate-600">
                                    Start Date
                                </p>
                                <p className="font-semibold text-green-600">
                                    {formatDateAndTime(tender.start_date)}
                                </p>
                            </div>

                            <div className="space-y-1 text-sm">
                                <p className="font-medium text-slate-600">
                                    End Date
                                </p>
                                <p className="font-semibold text-red-600">
                                    {formatDateAndTime(tender.end_date)}
                                </p>
                            </div>
                        </div>
                    </article>
                )}
            )}
        </div>
    )
}
