import { useGem } from "../context/gemContext";

export const TenderCard = () => {
    const { gemTenders } = useGem();
    
    const formatDateAndTime = (date: string) => {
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
                    <article key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md">
                        <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                            <div>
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

                                <h2 className="text-lg font-bold text-slate-900">{tender.title}</h2>

                                <p className="mt-2 text-sm text-slate-600">
                                    {tender.ministry_name} / {tender.department_name}
                                </p>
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
                                <p className="font-medium text-slate-500">
                                    Quantity
                                </p>
                                <p className="font-semibold text-blue-500">
                                    {tender.quantity}
                                </p>
                            </div>

                            <div className="space-y-1 text-sm">
                                <p className="font-medium text-slate-500">
                                    Start Date
                                </p>
                                <p className="font-semibold text-green-600">
                                    {formatDateAndTime(tender.start_date)}
                                </p>
                            </div>

                            <div className="space-y-1 text-sm">
                                <p className="font-medium text-slate-500">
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
