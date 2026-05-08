import { useTender } from "../../../context/tenderContext";
import { FilterTenders } from "../../tenders/FilterTenders";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";

export const GemTendersCard = ({ data }: { data: any[] }) => {
    const { currentTender, filterTenders, setFilterTenders } = useTender();
    const { sortBy, orderBy } = filterTenders[currentTender];

    const handleFilter = (
        sortBy: "opening_date" | "closing_date",
        orderBy: "latest" | "oldest"
    ) => {
        setFilterTenders(prev => ({
            ...prev,
            [currentTender]: { sortBy, orderBy }
        }));
    };

    return (
        <>
            <h1 className="text-3xl font-semibold text-blue-500 mx-4 my-1 tracking-wide">
                Goverment-e-Marketplace
            </h1>
            <p className="mx-4 mb-4 italic text-slate-700">
                Live bids from Government e-Marketplace
            </p>

            <FilterTenders sortBy={sortBy} orderBy={orderBy} onChange={handleFilter}/>

            <div className="flex flex-col gap-4 pb-4 overflow-y-auto">
                {data.map((tender, i) => {
                    return(
                        <article key={i} className="px-8 py-6 border border-slate-200 bg-white rounded-2xl shadow-md">
                            <div className="w-[100%] flex justify-between">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="px-3 py-2 text-xs font-semibold bg-blue-100 text-blue-700 rounded-lg">
                                        BID NO: {tender.bid_number}
                                    </span>
                                    
                                    {tender.ra_number && (
                                        <span className="px-3 py-2 bg-purple-100 text-xs font-semibold text-purple-700 rounded-lg">
                                            RA NO: {tender.ra_number}
                                        </span>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <a
                                        href={tender.bid_pdf}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="px-3 py-2 text-sm font-semibold text-white bg-blue-500 rounded-lg outline-none cursor-pointer hover:bg-blue-600"
                                    >
                                        Bid PDF
                                    </a>

                                    {tender.ra_pdf && (
                                        <a
                                            href={tender.ra_pdf}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="px-3 py-2 text-sm font-semibold text-white bg-purple-500 rounded-lg outline-none cursor-pointer hover:bg-purple-600"
                                        >
                                            RA PDF
                                        </a>
                                    )}
                                </div>
                            </div>
                            <div className="w-[90%] flex justify-between">
                                <div className="w-[50%] space-y-1">
                                    <p className="text-sm font-medium text-slate-500">
                                        Title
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
                            <div className="w-[86%] grid gap-4 border-t border-slate-100 mt-3 pt-3 sm:grid-cols-3">
                                <div className="text-sm space-y-1">
                                    <p className="font-medium text-slate-600">
                                        Quantity
                                    </p>
                                    <p className="font-semibold text-blue-500">
                                        {tender.quantity}
                                    </p>
                                </div>

                                <div className="text-sm space-y-1">
                                    <p className="font-medium text-slate-600">
                                        Start Date
                                    </p>
                                    <p className="font-semibold text-green-500">
                                        {formatDateAndTime(tender.opening_date)}
                                    </p>
                                </div>

                                <div className="text-sm space-y-1">
                                    <p className="font-medium text-slate-600">
                                        End Date
                                    </p>
                                    <p className="font-semibold text-red-500">
                                        {formatDateAndTime(tender.closing_date)}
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
