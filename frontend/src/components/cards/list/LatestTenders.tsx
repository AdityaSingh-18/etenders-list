import { Copy, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";
import { useTender } from "../../../context/tenderContext";

export const LatestTenders = () => {
    const [copied, setCopied] = useState(false);
    
    const { tenders, fetchTenders } = useTender();
    const data = tenders["rajasthan"] ?? [];

    const navigate = useNavigate();

    useEffect(() => {
        fetchTenders(false);
    }, []);

    const handleCopy = async (tender) => {
        await navigator.clipboard.writeText(tender.reference_number);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
    };

    return (
        <div className="h-screen overflow-y-scroll grid grid-cols md:grid-cols-2 gap-4">
        {data.map((tender, i) => {
            const daysLeft = Math.max(
        0,
        Math.ceil(
            (new Date(tender.end_date).getTime() - Date.now()) /
            (1000 * 60 * 60 * 24)
        )
    );
                return(
            <article key={i}
            className="
                group bg-white border border-slate-200 rounded-2xl
                shadow-sm hover:shadow-md transition-all duration-300
                flex flex-col justify-between
            "
        >
            {/* 🔹 Top Section */}
            <div className="flex justify-between items-start p-4">

                {/* Badges */}
                <div className="flex gap-2 text-xs font-medium">
                    <span className="px-2 py-1 rounded-md bg-orange-100 text-orange-600 border border-orange-200">
                        {tender.tender_type}
                    </span>
                    <span className="px-2 py-1 rounded-md bg-purple-100 text-purple-600 border border-purple-200">
                        {tender.source}
                    </span>
                </div>

                {/* Days Left */}
                <div className="text-right">
                    <p className={`text-xl font-bold ${daysLeft <= 2 ? "text-red-500" : "text-green-600"}`}>
                        {daysLeft}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">
                        Days Left
                    </p>
                </div>
            </div>

            {/* 🔹 Title */}
            <div className="px-4 pb-3">
                <h2
                    className="
                        text-[15px] md:text-base font-semibold leading-snug
                        text-slate-700 line-clamp-3
                        group-hover:text-indigo-600 transition-colors
                    "
                >
                    {tender.title}
                </h2>
            </div>

            {/* 🔹 Reference Number + Copy */}
            <div className="px-4 pb-3 flex items-center justify-between gap-2">
                <p className="text-xs text-slate-500 truncate">
                    Ref: {tender.reference_number}
                </p>

                <button
                    onClick={() => handleCopy(tender)}
                    className="
                        flex items-center gap-1 text-xs text-slate-500
                        hover:text-blue-600 transition
                    "
                >
                    {copied ? (
                        <>
                            <Check className="size-4" /> Copied
                        </>
                    ) : (
                        <>
                            <Copy className="size-4" /> Copy
                        </>
                    )}
                </button>
            </div>

            {/* 🔹 Value + Dates */}
            <div className="grid grid-cols-3 gap-2 px-4 py-3 border-t border-slate-100 text-center">

                <div>
                    <p className="text-[10px] text-slate-500 uppercase">
                        Value
                    </p>
                    <p className="text-sm font-semibold text-green-600">
                        ₹{tender.tender_value || "—"}
                    </p>
                </div>

                <div>
                    <p className="text-[10px] text-slate-500 uppercase">
                        Start
                    </p>
                    <p className="text-xs font-medium text-slate-700">
                        {formatDateAndTime(tender.start_date)}
                    </p>
                </div>

                <div>
                    <p className="text-[10px] text-slate-500 uppercase">
                        End
                    </p>
                    <p className="text-xs font-medium text-red-500">
                        {formatDateAndTime(tender.end_date)}
                    </p>
                </div>

            </div>

            {/* 🔹 CTA */}
            <div className="p-4">
                <button
                    onClick={() => navigate(`/tenders/${tender.id}`)}
                    className="
                        w-full py-2.5 rounded-lg text-sm font-semibold
                        bg-indigo-600 text-white
                        hover:bg-indigo-700 active:scale-95
                        transition-all
                    "
                >
                    View Details
                </button>
            </div>
        </article>
        );
        })}
        </div>
    );
};
