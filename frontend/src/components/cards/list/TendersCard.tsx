import { Copy } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";
import { useTender } from "../../../context/tenderContext";

export const TendersCard = () => {    
    const { tenders, fetchTenders } = useTender();

    const navigate = useNavigate();

    useEffect(() => {
        fetchTenders(false);
    }, []);

    const handleCopy = async (text: string) => {
        await navigator.clipboard.writeText(text);
    };

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
            {tenders.map((tender, i) => {
                const daysLeft = Math.max(
                    0,
                    Math.ceil(
                        (new Date(tender.end_date).getTime() - Date.now()) /
                        (1000 * 60 * 60 * 24)
                    )
                );

                return (
                    <article key={i}
                        className="group bg-white border border-slate-200 rounded-2xl px-4 md:px-6 py-3 md:pb-6
                        shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-4 justify-between"
                    >
                        <div className="flex justify-between items-center -mb-4 gap-2">
                            <div className="flex flex-wrap gap-2 text-xs font-medium">
                                <span className="px-2 py-1 rounded-md bg-orange-100 text-orange-600 border border-orange-200">
                                    {tender.tender_type}
                                </span>
                                <span className="px-2 py-1 rounded-md bg-purple-100 text-purple-600 border border-purple-200">
                                    {tender.source}
                                </span>
                            </div>

                            <div className="text-right shrink-0">
                                <p className={`text-2xl sm:text-3xl font-semibold ${
                                    daysLeft <= 3 ? "text-red-500" : "text-green-600"
                                }`}>
                                    {daysLeft}
                                </p>
                                <p className="text-[10px] sm:text-xs text-slate-500 font-medium">
                                    Days Left
                                </p>
                            </div>
                        </div>

                        <div>
                            <p className="text-xs text-slate-500 pb-1">TITLE</p>
                            <h2 className="h-16 text-sm sm:text-base font-semibold leading-snug text-slate-700 
                                line-clamp-3 group-hover:text-blue-600 transition-colors"
                            >
                                {tender.title}
                            </h2>
                        </div>

                        <div className="h-12 lg:h-8 flex flex-col lg:justify-between md:flex-row md:items-center gap-2 md:gap-8 lg:gap-2 text-xs 
                            md:text-sm">
                            <div className="flex items-center gap-2 break-all">
                                <p className="lg:truncate lg:w-30 text-slate-500">
                                    ID: {tender.tender_id}
                                </p>
                                <button
                                    onClick={() => handleCopy(tender.tender_id)}
                                    className="text-slate-500 hover:text-blue-600 transition"
                                >
                                    <Copy className="size-4" />
                                </button>
                            </div>

                            <div className="flex items-center gap-2 break-all">
                                <p className="lg:truncate lg:w-30 text-slate-500">
                                    Ref: {tender.reference_number}
                                </p>
                                <button
                                    onClick={() => handleCopy(tender.reference_number)}
                                    className="text-slate-500 hover:text-blue-600 transition"
                                >
                                    <Copy className="size-4" />
                                </button>
                            </div>
                        </div>

                        <div className="w-full px-6 lg:px-2 gap-4 flex justify-between text-center border-t border-slate-100">
                            <div>
                                <p className="text-[11px] text-slate-500 uppercase">
                                    Value
                                </p>
                                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                                    {tender.tender_value ? `₹${tender.tender_value}` : "NA"}
                                </p>
                            </div>

                            <div>
                                <p className="text-[11px] text-slate-500 uppercase">
                                    Start
                                </p>
                                <p className="text-xs sm:text-sm font-semibold text-green-700">
                                    {formatDateAndTime(tender.start_date)}
                                </p>
                            </div>

                            <div>
                                <p className="text-[11px] text-slate-500 uppercase">
                                    End
                                </p>
                                <p className="text-xs sm:text-sm font-semibold text-red-500">
                                    {formatDateAndTime(tender.end_date)}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate(`/tenders/${tender.id}`)}
                            className="w-full py-2 rounded-lg text-sm font-semibold cursor-pointer
                            bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 transition-all 
                            duration-100 text-white active:scale-95 transition-all"
                        >
                            View Details
                        </button>
                    </article>
                );
            })}
        </div>
    );
};