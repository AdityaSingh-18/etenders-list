import { useGem } from "../context/gemContext";

export const TenderCard = () => {
    const { gemTenders } = useGem(); 
    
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
            <h1 className="p-4 text-3xl font-semibold tracking-wide text-blue-500">
                Goverment-e-Marketplace
            </h1>
            <h2 className="mt-2 px-4 text-lg font-semibold text-slate-600">
                Latest Tenders
            </h2>
            <div className="flex flex-col overflow-y-auto my-3 gap-4">
                {gemTenders.map((tender, i) => {
                    return(
                        <article key={i} className="rounded-2xl border border-slate-200 bg-white px-8 py-6 shadow-md">
                            <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                                <div className="w-[100%] flex justify-between">
                                    <div className="mb-4 flex flex-wrap items-center gap-2">
                                        <span className="rounded-lg bg-blue-100 px-3 py-2 text-xs font-semibold text-blue-700">
                                            BID NO: {tender.bid_number}
                                        </span>

                                        {tender.ra_number && (
                                            <span className="rounded-lg bg-purple-100 px-3 py-2 text-xs font-semibold text-purple-700">
                                                RA NO: {tender.ra_number}
                                            </span>
                                        )}
                                    </div>
                                    <div className="mb-4 flex flex-wrap items-center gap-2">
                                        <a
                                            href={tender.bid_pdf}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="rounded-lg bg-blue-500 outline-none cursor-pointer px-3 py-2 text-sm font-semibold text-white hover:bg-blue-600"
                                        >
                                            Bid PDF
                                        </a>
                                        {tender.ra_pdf && (
                                            <a
                                                href={tender.ra_pdf}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="rounded-lg bg-purple-500 outline-none cursor-pointer px-3 py-2 text-sm font-semibold text-white hover:bg-purple-600"
                                            >
                                                RA PDF
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="w-[90%] flex justify-between">
                                    <div className="w-[50%] space-y-1">
                                        <p className="text-sm font-medium text-slate-500">
                                            Items
                                        </p>
                                        <h2 className="text-slate-700 break-words whitespace-normal">
                                            {tender.title}
                                        </h2>
                                    </div>
                                    <div className="w-[35%] space-y-1">
                                        <p className="text-sm font-medium text-slate-500">
                                            Ministry and Department
                                        </p>
                                        <p className="text-sm text-slate-700 break-words whitespace-normal">
                                            {tender.ministry_name}
                                        </p>
                                        <p className="text-sm text-slate-700 break-words whitespace-normal">
                                            {tender.department_name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-3 grid gap-4 border-t border-slate-100 pt-3 sm:grid-cols-3">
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
                                    <p className="font-semibold text-green-500">
                                        {formatDateAndTime(tender.start_date)}
                                    </p>
                                </div>

                                <div className="space-y-1 text-sm">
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
