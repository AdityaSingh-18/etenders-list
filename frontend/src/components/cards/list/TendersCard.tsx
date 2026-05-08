import { Copy, CopyCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDate, formatTime } from "../../../utils/formatDateAndTime";
import { useTender } from "../../../context/tenderContext";

export const TendersCard = () => {    
    const {
        tenders,
        fetchTenders,
    } = useTender();

    useEffect(() => {
        fetchTenders(false);
    }, []);

    const [copying, setCopying] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleCopy = async (text: string, id: string) => {
        await navigator.clipboard.writeText(text);
        setCopying(id)
        setTimeout(() => {
            setCopying(null);
        }, 1200);
    };

    const getTenderClosingDays = (endDate: string) => {
        return Math.max(
            0,
            Math.ceil(
                (new Date(endDate).getTime() - Date.now()) / 
                (1000 * 60 * 60 * 24)
            )
        );
    };
            
    return (
        <>
            {tenders.map((tender, i) => {
                
                const closingInDays = getTenderClosingDays(tender.closing_date);
                
                return(
                    <div key={i} className="group bg-white rounded-2xl p-4 border border-slate-200 shadow-lg 
                        shadow-slate-200">
                        <div className="flex justify-between items-center gap-4 border-b-2 border-slate-200 
                            px-3 pb-2">
                            <div className="flex flex-wrap text-xs font-semibold items-center gap-2">
                                <span className="px-2 py-1 rounded-md bg-orange-100 text-orange-600 border 
                                    border-orange-200">
                                    {tender.tender_type}
                                </span>
                                <span className="px-2 py-1 rounded-md bg-purple-100 text-purple-600 border 
                                    border-purple-200">
                                    {tender.source}
                                </span>
                            </div>

                            <div className="flex flex-col items-center shrink-0">
                                <p className="text-xs text-slate-500 font-medium">
                                    Closes In
                                </p>
                                <p className={`flex items-end gap-1 font-semibold ${closingInDays <= 3 
                                    ? "text-red-500" 
                                    : (closingInDays <= 7 
                                        ? "text-yellow-500" 
                                        : "text-green-500")}
                                    `}
                                >
                                    <span className="text-3xl">
                                        {closingInDays}
                                    </span>

                                    <span className="text-xs mb-1 font-medium">
                                        days
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div className="px-3 space-y-4">
                            <div className="mt-3">
                                <p className="text-xs text-slate-500 pb-1 uppercase">
                                    Title
                                </p>
                                <h2 className="text-[17px] font-semibold leading-snug text-slate-700 
                                    line-clamp-3 group-hover:text-blue-600 transition-colors"
                                >
                                    {tender.title}
                                </h2>
                            </div>

                            <div className="flex flex-col md:flex-row justify-between items-start 
                                md:items-center gap-4">
                                <div className="sm:w-1/2 flex flex-col gap-1">
                                    <p className="text-xs text-slate-600 px-2">
                                        Tender ID
                                    </p>

                                    <div className="flex items-center justify-between gap-2 bg-slate-100 
                                        rounded-xl p-2 md:p-3 border border-slate-100">
                                        <p className="tracking-wide text-xs text-slate-700 truncate">
                                            {tender.tender_id}
                                        </p>

                                        <button onClick={() => handleCopy(tender.tender_id, `id-${i}`)} 
                                            className="flex text-sm items-center gap-1 text-slate-500 
                                            hover:text-indigo-600 cursor-pointer transition">
                                            {copying === `id-${i}`
                                                ?   <>
                                                        Copied
                                                        <CopyCheck size={16} />
                                                    </>  
                                                :   <>
                                                        Copy
                                                        <Copy size={16} />
                                                    </>
                                            }
                                        </button>
                                    </div>
                                </div>

                                <div className="sm:w-1/2 flex flex-col gap-1">
                                    <p className="text-xs text-slate-600 px-2">
                                        Reference Number
                                    </p>

                                    <div className="flex items-center justify-between gap-2 bg-slate-100 
                                        rounded-xl p-2 md:p-3 border border-slate-100">
                                        <p className="tracking-wide text-xs text-slate-700 truncate">
                                            {tender.reference_number}
                                        </p>

                                        <button onClick={() => handleCopy(tender.reference_number, `ref-${i}`)} className="flex 
                                            text-sm items-center gap-1 text-slate-500 hover:text-indigo-600 
                                            cursor-pointer transition">
                                            {copying === `ref-${i}`
                                                ?   <>
                                                        Copied
                                                        <CopyCheck size={16} />
                                                    </>
                                                :   <>
                                                        Copy
                                                        <Copy size={16} />
                                                    </>
                                            }
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col sm:items-end sm:flex-row gap-4">
                                <div className="grid grid-cols-1 sm:grid-cols-3 items-start gap-4 flex-1">
                                    <div className="flex sm:flex-col gap-3 sm:gap-1 items-center justify-start 
                                        sm:justify-center">
                                        <h3 className="text-xs text-slate-600">
                                            Tender Value
                                        </h3>
                                        <div className="text-[15px] font-semibold text-indigo-600">
                                            {tender.tender_value ? `₹${tender.tender_value}` : "NA"}
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-col gap-3 sm:gap-1 items-start sm:items-center 
                                        justify-start sm:justify-center">
                                        <h3 className="text-xs text-slate-600">
                                            Opening Date
                                        </h3>
                                        <div className="font-semibold flex sm:flex-col gap-1 items-center 
                                            justify-center text-green-600">
                                            <span className="text-sm">
                                                {formatDate(tender.opening_date)}
                                            </span>
                                            <span className="text-[13px]">
                                                {formatTime(tender.opening_date)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex sm:flex-col gap-3 sm:gap-1 items-start sm:items-center 
                                        justify-start sm:justify-start">
                                        <h3 className="text-xs text-slate-600">
                                            Closing Date
                                        </h3>
                                        <div className="font-semibold flex sm:flex-col gap-1 items-center 
                                            justify-center text-red-600">
                                            <span className="text-sm">
                                                {formatDate(tender.closing_date)}
                                            </span>
                                            <span className="text-[13px]">
                                                {formatTime(tender.closing_date)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={() => navigate(`/tenders/${tender.id}`)} className="w-full 
                                    sm:w-auto px-4 py-2.5 rounded-lg text-[15px] font-semibold cursor-pointer
                                    bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 transition-all 
                                    duration-100 text-white active:scale-95 transition-all"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            )}
        </>
    );
};