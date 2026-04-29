import { useNavigate } from "react-router-dom";
import {
    ArrowRight,
    CalendarCheck,
    CalendarX,
    Hash,
    MapPin,
    IndianRupee,
    Tag,
    Building2,
    Clock,
} from "lucide-react";
import { useTender } from "../../../context/tenderContext";
import { FilterTenders } from "../../ui/FilterTenders";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Tender {
    id: string | number;
    title: string;
    reference_number: string;
    start_date: string;
    end_date: string;
    organisation_chain?: string;
    location?: string;
    tender_value?: number;
    tender_type?: string;
    category?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fmtCurrency = (val: number | null | undefined): string =>
    val != null ? `₹${Number(val).toLocaleString("en-IN")}` : "—";

const getStatusInfo = (startDate: string, endDate: string) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start)
        return {
            label: "Upcoming",
            className: "bg-sky-50 text-sky-700 border-sky-200",
        };
    if (now > end)
        return {
            label: "Closed",
            className: "bg-red-50 text-red-600 border-red-200",
        };

    const daysLeft = Math.ceil(
        (end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
    );
    if (daysLeft <= 3)
        return {
            label: `${daysLeft}d left`,
            className: "bg-orange-50 text-orange-600 border-orange-200",
        };
    return {
        label: "Active",
        className: "bg-green-50 text-green-700 border-green-200",
    };
};

// ─── Single Card ─────────────────────────────────────────────────────────────

const TenderCard = ({ tender }: { tender: Tender }) => {
    const navigate = useNavigate();
    const status = getStatusInfo(tender.start_date, tender.end_date);

    return (
        <article
            onClick={() => navigate(`/rajasthan-tenders/${tender.id}`)}
            className="group bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-pointer"
        >
            {/* Top accent line — animates on hover */}
            <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-blue-700 to-blue-400 transition-all duration-300" />

            <div className="p-5">
                {/* ── Row 1: title + badges ── */}
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                        {/* Meta tags */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                            <span
                                className={`inline-flex items-center text-[11px] font-semibold px-2 py-0.5 rounded-full border ${status.className}`}
                            >
                                {status.label}
                            </span>
                            {tender.tender_type && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                                    <Tag size={10} /> {tender.tender_type}
                                </span>
                            )}
                            {tender.category && (
                                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                                    {tender.category}
                                </span>
                            )}
                        </div>

                        <h2 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-blue-800 transition-colors">
                            {tender.title}
                        </h2>
                    </div>

                    {/* Arrow button */}
                    <div className="shrink-0 w-8 h-8 rounded-lg border border-gray-200 bg-gray-50 group-hover:bg-blue-700 group-hover:border-blue-700 flex items-center justify-center transition-all duration-200">
                        <ArrowRight
                            size={15}
                            className="text-gray-400 group-hover:text-white transition-colors"
                        />
                    </div>
                </div>

                {/* ── Row 2: meta info ── */}
                <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5">
                        <Hash size={11} className="text-gray-400 shrink-0" />
                        <span className="font-mono">
                            {tender.reference_number}
                        </span>
                    </span>
                    {tender.organisation_chain && (
                        <span className="flex items-center gap-1.5 max-w-[260px] truncate">
                            <Building2
                                size={11}
                                className="text-gray-400 shrink-0"
                            />
                            {tender.organisation_chain}
                        </span>
                    )}
                    {tender.location && (
                        <span className="flex items-center gap-1.5">
                            <MapPin
                                size={11}
                                className="text-gray-400 shrink-0"
                            />
                            {tender.location}
                        </span>
                    )}
                    {tender.tender_value != null && (
                        <span className="flex items-center gap-1 font-semibold text-blue-900">
                            <IndianRupee size={11} className="shrink-0" />
                            {fmtCurrency(tender.tender_value)}
                        </span>
                    )}
                </div>

                {/* ── Row 3: dates ── */}
                <div className="flex items-center gap-3 pt-3.5 border-t border-gray-100">
                    <div className="flex items-center gap-1.5 text-xs">
                        <div className="w-6 h-6 rounded-md bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shrink-0">
                            <CalendarCheck size={12} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">
                                Start
                            </span>
                            <span className="font-semibold text-green-700">
                                {formatDateAndTime(tender.start_date)}
                            </span>
                        </div>
                    </div>

                    <div className="flex-1 h-px bg-gray-200 relative">
                        <Clock
                            size={10}
                            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-300 bg-white"
                        />
                    </div>

                    <div className="flex items-center gap-1.5 text-xs">
                        <div className="w-6 h-6 rounded-md bg-red-50 border border-red-200 text-red-500 flex items-center justify-center shrink-0">
                            <CalendarX size={12} />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-medium leading-none mb-0.5">
                                End
                            </span>
                            <span className="font-semibold text-red-600">
                                {formatDateAndTime(tender.end_date)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export const RajasthanTendersCard = ({ data }: { data: Tender[] }) => {
    const { currentTender, filterTenders, setFilterTenders } = useTender();
    const { sortBy, orderBy } = filterTenders[currentTender];

    const handleFilter = (
        sortBy: "start_date" | "end_date",
        orderBy: "latest" | "oldest",
    ) => {
        setFilterTenders((prev: any) => ({
            ...prev,
            [currentTender]: { sortBy, orderBy },
        }));
    };

    const active = data.filter((t) => {
        const now = new Date();
        return new Date(t.start_date) <= now && new Date(t.end_date) >= now;
    }).length;

    return (
        <div className="flex flex-col min-h-[88vh] bg-slate-100">
            {/* ── Header ── */}
            <div className="bg-gradient-to-r from-[#0f2550] to-[#1a3a6b] px-6 py-5 shrink-0">
                <h1 className="text-xl font-bold text-white tracking-tight">
                    Rajasthan Government Tenders
                </h1>
                <p className="text-xs text-white/55 mt-1">
                    Latest tenders from Rajasthan eProcurement Portal
                </p>

                {/* Stats row */}
                <div className="flex items-center gap-4 mt-4">
                    <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-3 py-1.5">
                        <span className="text-lg font-bold text-white">
                            {data.length}
                        </span>
                        <span className="text-[11px] text-white/50">Total</span>
                    </div>
                    <div className="flex items-center gap-2 bg-green-500/20 border border-green-400/20 rounded-lg px-3 py-1.5">
                        <span className="text-lg font-bold text-green-300">
                            {active}
                        </span>
                        <span className="text-[11px] text-green-400/80">
                            Active
                        </span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-lg px-3 py-1.5">
                        <span className="text-lg font-bold text-white">
                            {data.length - active}
                        </span>
                        <span className="text-[11px] text-white/50">
                            Closed / Upcoming
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Filter bar ── */}
            <FilterTenders
                sortBy={sortBy}
                orderBy={orderBy}
                onChange={handleFilter}
            />

            {/* ── Cards list ── */}
            <div className="overflow-hidden px-4 h-full py-3 flex flex-col gap-3">
                {data.length === 0 ? (
                    <div className="flex flex-col items-center h-full justify-center gap-3 text-gray-400">
                        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center">
                            <Hash size={22} className="text-gray-300" />
                        </div>
                        <p className="text-sm font-medium">No tenders found</p>
                    </div>
                ) : (
                    data.map((tender) => (
                        <TenderCard key={tender.id} tender={tender} />
                    ))
                )}
            </div>
        </div>
    );
};
