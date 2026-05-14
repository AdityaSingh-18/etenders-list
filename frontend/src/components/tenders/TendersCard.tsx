import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Tender } from "../../types/tender";
import { formatDate, formatTime } from "../../utils/formatDateAndTime";
import { formatCurrency } from "../../utils/formatCurrency";
import { Copy, CopyCheck } from "lucide-react";
import { Tooltip } from "../ui/Tooltip";

type TendersCardProps = {
    tenders: Tender[];
};

export const TendersCard = ({ tenders }: TendersCardProps) => {
    const [copying, setCopying] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleCopy = async (text: string, id: string) => {
        if (!text) return;

        try {
            await navigator.clipboard.writeText(text);
            setCopying(id);

            setTimeout(() => {
                setCopying(null);
            }, 1200);
        } catch {
            setCopying(null);
        }
    };

    const getTenderClosingTime = (endDate: string | null) => {
        if (!endDate) {
            return {
                value: 0,
                unit: "closed",
            };
        }

        const diffMs = new Date(endDate).getTime() - Date.now();
        if (diffMs <= 0) {
            return {
                value: 0,
                unit: "closed",
            };
        }

        const MINUTE = 1000 * 60;
        const HOUR = MINUTE * 60;
        const DAY = HOUR * 24;

        const days = Math.floor(diffMs / DAY);
        const hours = Math.floor((diffMs % DAY) / HOUR);
        const minutes = Math.floor((diffMs % HOUR) / MINUTE);

        if (days > 0) {
            return {
                value: days,
                unit: days === 1 ? "day" : "days",
            };
        }

        if (hours > 0) {
            return {
                value: hours,
                unit: hours === 1 ? "hour" : "hours",
            };
        }

        return {
            value: minutes,
            unit: minutes === 1 ? "minute" : "minutes",
        };
    };

    const getClosingColor = (
        value: number,
        unit: string
    ) => {

        if (unit != "day" && unit != "days")    return "text-red-500";
        if (value <= 3)    return "text-yellow-500";
        return "text-green-500";
    };

    return (
        <>
            {tenders.map((tender) => {
                const closingInfo = getTenderClosingTime(tender.closing_date);

                const tenderIdCopyKey = `tender-id-${tender.id}`;
                const refCopyKey = `reference-${tender.id}`;

                return (
                    <article key={tender.id} className="group/title flex h-full flex-col rounded-2xl border 
                        border-slate-200 bg-white px-2 py-4 md:px-4 shadow-md shadow-slate-200"
                    >
                        <div className="flex justify-between items-center gap-4 border-b-2 border-slate-200 
                            px-1 md:px-3 pb-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                                <span className="rounded-md border border-orange-200 bg-orange-100 px-2 
                                    py-1 text-orange-600">
                                    {tender.tender_type}
                                </span>

                                <span className="rounded-md border border-purple-200 bg-purple-100 px-2 
                                    py-1 text-purple-600">
                                    {tender.source}
                                </span>
                            </div>

                            <div className="shrink-0 text-center">
                                {closingInfo.unit === "closed"
                                    ? 
                                    <p className="px-2 py-1 bg-red-200 border border-red-300 rounded-lg 
                                        text-lg font-semibold text-red-500">
                                        Closed
                                    </p>
                                    :
                                    <>
                                        <p className="text-xs font-semibold text-slate-500">
                                            Closes In
                                        </p>

                                        <p className={`flex items-end justify-center gap-1 font-semibold 
                                            ${getClosingColor(closingInfo.value, closingInfo.unit)}`}
                                        >
                                            <span className="text-3xl leading-none">
                                                {closingInfo.value}
                                            </span>

                                            <span className="text-[13px] font-semibold">
                                                {closingInfo.unit}
                                            </span>
                                        </p>
                                    </>
                                }
                            </div>
                        </div>

                        <div className="flex flex-1 flex-col space-y-4 px-2 md:px-3 pt-4">
                            <div>
                                <p className="pb-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                                    Title
                                </p>

                                <h2 className="line-clamp-3 md:text-lg font-semibold leading-snug text-slate-700 
                                    transition-colors group-hover/title:text-blue-600">
                                    {tender.title}
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="space-y-1">
                                    <p className="px-2 text-xs font-semibold text-slate-600">
                                        Tender ID
                                    </p>

                                    <div className="flex items-center justify-between gap-3 
                                        rounded-lg border border-slate-200 bg-slate-100 px-2 py-1 md:px-3 md:py-2">
                                        <div className="group relative min-w-0 flex-1">
                                            <p className="truncate text-xs tracking-wide text-slate-700">
                                                {tender.tender_id}
                                            </p>
                                            <Tooltip text={tender.tender_id} />
                                        </div>
                                        
                                        <button 
                                            type="button" 
                                            onClick={() => handleCopy(tender.tender_id, tenderIdCopyKey)}
                                            className="flex shrink-0 cursor-pointer items-center gap-1 rounded-md 
                                            px-2 py-1 text-xs font-semibold text-slate-500 transition-colors 
                                            hover:text-indigo-600"
                                            aria-label="Copy tender ID"
                                        >
                                            {copying === tenderIdCopyKey ? (
                                                <>
                                                    Copied
                                                    <CopyCheck size={14} />
                                                </>
                                            ) : (
                                                <>
                                                    Copy
                                                    <Copy size={14} />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <p className="px-2 text-xs font-semibold text-slate-600">
                                        Reference Number
                                    </p>

                                    <div className="flex items-center justify-between gap-3 
                                        rounded-lg border border-slate-200 bg-slate-100 px-2 py-1 md:px-3 md:py-2">
                                        <div className="group relative min-w-0 flex-1">
                                            <p className="truncate text-xs tracking-wide text-slate-700">
                                                {tender.reference_number}
                                            </p>
                                            <Tooltip text={tender.reference_number} />
                                        </div>


                                        <button 
                                            type="button" 
                                            onClick={() => handleCopy(tender.reference_number, refCopyKey)}
                                            className="flex shrink-0 cursor-pointer items-center gap-1 rounded-md 
                                            px-2 py-1 text-xs font-semibold text-slate-500 transition-colors 
                                            hover:text-indigo-600"
                                            aria-label="Copy Reference number"
                                        >
                                            {copying === refCopyKey ? (
                                                <>
                                                    Copied
                                                    <CopyCheck size={14} />
                                                </>
                                            ) : (
                                                <>
                                                    Copy
                                                    <Copy size={14} />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-slate-200 bg-slate-100 px-4 py-2">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <div>
                                        <h3 className="text-xs font-semibold text-slate-600">
                                            Tender Value
                                        </h3>

                                        <p className="mt-1 text-[15px] font-semibold text-indigo-600">
                                            {formatCurrency(tender.tender_value)}
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-semibold text-slate-600">
                                            Opening Date
                                        </h3>

                                        <p className="mt-1 flex flex-wrap items-center gap-1 text-sm 
                                            font-semibold text-green-600 sm:block">
                                            <span>
                                                {formatDate(tender.opening_date)}
                                            </span>

                                            <span className="text-xs sm:block">
                                                {formatTime(tender.opening_date)}
                                            </span>
                                        </p>
                                    </div>

                                    <div>
                                        <h3 className="text-xs font-semibold text-slate-600">
                                            Closing Date
                                        </h3>

                                        <p className="mt-1 flex flex-wrap items-center gap-1 text-sm 
                                            font-semibold text-red-500 sm:block">
                                            <span>
                                                {formatDate(tender.closing_date)}
                                            </span>

                                            <span className="text-xs sm:block">
                                                {formatTime(tender.closing_date)}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto flex items-center justify-end pt-2">
                                <button
                                    type="button" 
                                    onClick={() => navigate(`/tender-details/${encodeURIComponent(tender.tender_id)}`)}
                                    className="w-full cursor-pointer rounded-lg bg-gradient-to-r from-blue-600 
                                    to-indigo-600 px-5 py-2 text-[15px] font-semibold text-white transition-all
                                    duration-100 hover:to-indigo-700 active:scale-95 sm:w-auto"
                                >
                                    View Details
                                </button>
                            </div>
                        </div>
                    </article>
                );
            })}
        </>
    );
};
