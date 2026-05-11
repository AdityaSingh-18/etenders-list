import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import {
    Building2,
    FileText,
    Hash,
    Tag,
    MapPin,
    Pin,
    IndianRupee,
    CalendarClock,
    CalendarCheck,
    CalendarX,
    CalendarRange,
    UserRound,
    BadgeInfo,
    Layers,
    ShieldCheck,
    Banknote,
    CreditCard,
    Clock,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Landmark,
    ClipboardList,
    ScrollText,
    Globe,
    Briefcase,
    Package,
    Timer,
    Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface TenderDetails {
    // General
    organisation: string;
    department: string;
    reference_number: string;
    tender_id: string;
    withdrawal_allowed: boolean;
    tender_type: string;
    form_contract: string;
    category: string;
    covers: number;
    general_eval_allowed: boolean;
    itemwise_eval_allowed: boolean;
    payment_mode: string;
    multi_currency_boq_allowed: boolean;
    multi_currency_fee_allowed: boolean;
    two_stage_allowed: boolean;

    // Tender Fees
    tender_fee: number;
    processing_fee: number;
    fee_payable_to: string;
    fee_payable_at: string;
    fee_exemption_allowed: boolean;

    // EMD
    emd_amount: number;
    emd_exemption: boolean;
    emd_fee_type: string;
    emd_percentage: number;
    emd_payable_to: string;
    emd_payable_at: string;

    // Work Details
    title: string;
    work_description: string;
    nda: string;
    remarks: string;
    tender_value: number;
    product_category: string;
    sub_category: string;
    contract_type: string;
    bid_validity: number;
    work_period: number;
    location: string;
    pincode: string;
    prebid_meeting_place: string;
    prebid_meeting_address: string;
    prebid_meeting_date: string;
    bid_opening_place: string;
    nda_allowed: boolean;
    preferential_allowed: boolean;

    // Dates
    published: string;
    bid_opening: string;
    doc_download_sale_start: string;
    doc_download_sale_end: string;
    clarification_start: string;
    clarification_end: string;
    opening_date: string;
    closing_date: string;

    // Authority
    name: string;
    address: string;
}

const fmt = (val: string | number | null | undefined): string =>
    val == null || val === "" ? "—" : String(val);

const fmtCurrency = (val: number | null | undefined): string =>
    val != null && val !== (null as unknown as number)
        ? `₹${Number(val).toLocaleString("en-IN")}`
        : "—";

const fmtDate = (val: string | null | undefined): string => {
    if (!val) return "—";
    const d = new Date(val);
    if (isNaN(d.getTime())) return val;
    return d.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

const BoolBadge = ({ value }: { value: boolean }) =>
    value ? (
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-green-50 text-green-700">
            <CheckCircle2 size={12} /> Yes
        </span>
    ) : (
        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-red-50 text-red-600">
            <XCircle size={12} /> No
        </span>
    );

interface FieldProps {
    label: string;
    value: string | number | null | undefined;
    icon?: LucideIcon;
    mono?: boolean;
    currency?: boolean;
}

const Field = ({ label, value, icon: Icon, mono, currency }: FieldProps) => (
    <div className="flex items-baseline justify-between gap-4 py-2.5 border-b border-gray-100 last:border-0 text-sm">
        <span className="flex items-center gap-1.5 text-gray-500 font-semibold shrink-0 min-w-[140px] text-xs">
            {Icon && <Icon size={12} className="text-gray-400 shrink-0" />}
            {label}
        </span>
        <span
            className={[
                "font-semibold text-right break-words",
                currency ? "text-blue-900 font-bold" : "text-gray-800",
                mono ? "font-mono text-xs" : "",
            ].join(" ")}
        >
            {currency ? fmtCurrency(value as number) : fmt(value)}
        </span>
    </div>
);

interface BoolFieldProps {
    label: string;
    value: boolean;
    icon?: LucideIcon;
}

const BoolField = ({ label, value, icon: Icon }: BoolFieldProps) => (
    <div className="flex items-center justify-between gap-2 py-2 border-b border-gray-100 last:border-0 text-sm">
        <span className="flex items-center gap-1.5 text-gray-500 font-semibold text-xs">
            {Icon && <Icon size={12} className="text-gray-400 shrink-0" />}
            {label}
        </span>
        <BoolBadge value={value} />
    </div>
);

interface SectionProps {
    title: string;
    icon: LucideIcon;
    children: React.ReactNode;
    amber?: boolean;
}

const Section = ({ title, icon: Icon, children, amber }: SectionProps) => (
    <div
        className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden ${
            amber
                ? "border-t-2 border-t-amber-400"
                : "border-t-2 border-t-blue-700"
        }`}
    >
        <div className="flex items-center gap-2.5 px-5 py-4 border-b border-gray-100 bg-gray-50/70">
            <span className="w-7 h-7 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Icon size={15} />
            </span>
            <h2 className="text-sm font-bold text-blue-950 tracking-tight">
                {title}
            </h2>
        </div>
        <div className="p-5 flex flex-col gap-4">{children}</div>
    </div>
);

interface DateRowProps {
    label: string;
    value: string | null | undefined;
    icon: LucideIcon;
    highlight?: boolean;
}

const DateRow = ({ label, value, icon: Icon, highlight }: DateRowProps) => (
    <div
        className={`flex items-center gap-3.5 px-3 py-2.5 rounded-lg transition-colors ${
            highlight ? "bg-blue-50" : "hover:bg-gray-50"
        }`}
    >
        <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                highlight
                    ? "bg-blue-100 border-blue-200 text-blue-700"
                    : "bg-gray-50 border-gray-200 text-gray-400"
            }`}
        >
            <Icon size={17} />
        </div>
        <div className="flex flex-col">
            <span className="text-[11px] text-gray-500 font-semibold">
                {label}
            </span>
            <span
                className={`text-sm font-bold mt-0.5 ${highlight ? "text-blue-700" : "text-gray-800"}`}
            >
                {fmtDate(value)}
            </span>
        </div>
    </div>
);

interface StatCardProps {
    label: string;
    value: string;
    icon: LucideIcon;
}

const StatCard = ({ label, value, icon: Icon }: StatCardProps) => (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Icon size={20} />
        </div>
        <div>
            <div className="text-lg font-bold text-blue-950">{value}</div>
            <div className="text-xs text-gray-500 font-semibold mt-0.5">
                {label}
            </div>
        </div>
    </div>
);

interface DescBlockProps {
    label: string;
    icon: LucideIcon;
    text: string;
}

const DescBlock = ({ label, icon: Icon, text }: DescBlockProps) => (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">
            <Icon size={12} /> {label}
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
    </div>
);

export const TenderDetails = () => {
    const { id } = useParams<{ id: string }>();
    const [details, setDetails] = useState<TenderDetails | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await axios.get<TenderDetails>(
                    `${BACKEND_URL}/api/tender/${id}`,
                );
                setDetails(res.data);
            } catch (err) {
                console.error("Error fetching details", err);
                setError(true);
            }
        };
        fetchDetails();
    }, [id]);

    if (error)
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-gray-500">
                <XCircle size={40} className="text-red-500" />
                <p className="text-sm">Failed to load tender details.</p>
            </div>
        );

    if (!details)
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-3 text-gray-500">
                <div className="w-9 h-9 border-[3px] border-gray-200 border-t-blue-700 rounded-full animate-spin" />
                <p className="text-sm">Loading tender details…</p>
            </div>
        );

    return (
        <div className="min-h-screen bg-slate-100">
            <div className="bg-gradient-to-br from-[#0f2550] via-[#1a3a6b] to-[#1e4d8c] px-6 py-10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex items-center gap-1.5 text-xs text-white/50 mb-5">
                        <span>Tenders</span>
                        <ChevronRight size={13} />
                        <span>Rajasthan</span>
                        <ChevronRight size={13} />
                        <span className="text-white/80">Details</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/20">
                            <Hash size={11} /> {fmt(details.reference_number)}
                        </span>
                        {details.tender_type && (
                            <span className="text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                                {details.tender_type}
                            </span>
                        )}
                        {details.category && (
                            <span className="text-[11px] font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-sky-400/20 text-sky-300 border border-sky-400/30">
                                {details.category}
                            </span>
                        )}
                    </div>

                    <h1 className="text-2xl md:text-3xl font-bold text-white leading-snug mb-3 max-w-4xl">
                        {fmt(details.title)}
                    </h1>

                    <div className="flex items-start gap-2 text-sm text-white/60 mb-8">
                        <Building2 size={15} className="shrink-0 mt-0.5" />
                        <span>{fmt(details.department)}</span>
                    </div>

                    <div className="flex flex-wrap items-stretch divide-x divide-white/10 border border-white/15 rounded-xl w-fit overflow-hidden bg-white/5 backdrop-blur-sm">
                        {(
                            [
                                {
                                    icon: IndianRupee,
                                    label: "Tender Value",
                                    value: fmtCurrency(details.tender_value),
                                },
                                {
                                    icon: MapPin,
                                    label: "Location",
                                    value: fmt(details.location),
                                },
                                {
                                    icon: Timer,
                                    label: "Bid Validity",
                                    value: details.bid_validity
                                        ? `${details.bid_validity} days`
                                        : "—",
                                },
                                {
                                    icon: Layers,
                                    label: "Covers",
                                    value: fmt(details.covers),
                                },
                            ] as {
                                icon: LucideIcon;
                                label: string;
                                value: string;
                            }[]
                        ).map(({ icon: Icon, label, value }) => (
                            <div
                                key={label}
                                className="flex items-center gap-2 px-5 py-3.5 text-sm"
                            >
                                <Icon
                                    size={14}
                                    className="text-white/40 shrink-0"
                                />
                                <span className="font-bold text-white">
                                    {value}
                                </span>
                                <span className="text-[11px] text-white/40">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
                    <StatCard
                        icon={CreditCard}
                        label="Tender Fee"
                        value={fmtCurrency(details.tender_fee)}
                    />
                    <StatCard
                        icon={Banknote}
                        label="EMD Amount"
                        value={fmtCurrency(details.emd_amount)}
                    />
                    <StatCard
                        icon={Clock}
                        label="Work Period"
                        value={
                            details.work_period
                                ? `${details.work_period} days`
                                : "—"
                        }
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
                    <div className="flex flex-col gap-5">
                        <Section
                            title="General Information"
                            icon={ClipboardList}
                        >
                            <div>
                                <Field
                                    label="Tender ID"
                                    value={details.tender_id}
                                    icon={Hash}
                                    mono
                                />
                                <Field
                                    label="Reference No."
                                    value={details.reference_number}
                                    icon={Hash}
                                    mono
                                />
                                <Field
                                    label="Organisation"
                                    value={details.organisation}
                                    icon={Building2}
                                />
                                <Field
                                    label="Tender Type"
                                    value={details.tender_type}
                                    icon={Tag}
                                />
                                <Field
                                    label="Form of Contract"
                                    value={details.form_contract}
                                    icon={ScrollText}
                                />
                                <Field
                                    label="Category"
                                    value={details.category}
                                    icon={Tag}
                                />
                                <Field
                                    label="Payment Mode"
                                    value={details.payment_mode}
                                    icon={CreditCard}
                                />
                                <Field
                                    label="No. of Covers"
                                    value={details.covers}
                                    icon={Layers}
                                />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                                <BoolField
                                    label="Withdrawal Allowed"
                                    value={details.withdrawal_allowed}
                                    icon={ShieldCheck}
                                />
                                <BoolField
                                    label="General Tech Eval"
                                    value={details.general_eval_allowed}
                                    icon={CheckCircle2}
                                />
                                <BoolField
                                    label="ItemWise Tech Eval"
                                    value={details.itemwise_eval_allowed}
                                    icon={CheckCircle2}
                                />
                                <BoolField
                                    label="Multi Currency (BOQ)"
                                    value={details.multi_currency_boq_allowed}
                                    icon={Globe}
                                />
                                <BoolField
                                    label="Multi Currency (Fee)"
                                    value={details.multi_currency_fee_allowed}
                                    icon={Globe}
                                />
                                <BoolField
                                    label="Two Stage Bidding"
                                    value={details.two_stage_allowed}
                                    icon={Layers}
                                />
                            </div>
                        </Section>

                        <Section title="Work Details" icon={Briefcase}>
                            <div>
                                <Field
                                    label="Product Category"
                                    value={details.product_category}
                                    icon={Package}
                                />
                                <Field
                                    label="Sub Category"
                                    value={details.sub_category}
                                    icon={Package}
                                />
                                <Field
                                    label="Contract Type"
                                    value={details.contract_type}
                                    icon={FileText}
                                />
                                <Field
                                    label="Bid Validity"
                                    value={
                                        details.bid_validity
                                            ? `${details.bid_validity} days`
                                            : null
                                    }
                                    icon={Timer}
                                />
                                <Field
                                    label="Period of Work"
                                    value={
                                        details.work_period
                                            ? `${details.work_period} days`
                                            : null
                                    }
                                    icon={Clock}
                                />
                                <Field
                                    label="Location"
                                    value={details.location}
                                    icon={MapPin}
                                />
                                <Field
                                    label="Pincode"
                                    value={details.pincode}
                                    icon={Pin}
                                    mono
                                />
                                <Field
                                    label="Bid Opening Place"
                                    value={details.bid_opening_place}
                                    icon={MapPin}
                                />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                                <BoolField
                                    label="NDA Tender Allowed"
                                    value={details.nda_allowed}
                                    icon={ShieldCheck}
                                />
                                <BoolField
                                    label="Preferential Bidder"
                                    value={details.preferential_allowed}
                                    icon={Users}
                                />
                            </div>
                            {details.work_description && (
                                <DescBlock
                                    label="Work Description"
                                    icon={ScrollText}
                                    text={details.work_description}
                                />
                            )}
                            {details.nda && (
                                <DescBlock
                                    label="NDA / Pre-Qualification"
                                    icon={ShieldCheck}
                                    text={details.nda}
                                />
                            )}
                            {details.remarks && (
                                <DescBlock
                                    label="Independent Monitor / Remarks"
                                    icon={BadgeInfo}
                                    text={details.remarks}
                                />
                            )}
                        </Section>

                        {(details.prebid_meeting_place ||
                            details.prebid_meeting_date) && (
                            <Section title="Pre-Bid Meeting" icon={Users}>
                                <div>
                                    <Field
                                        label="Place"
                                        value={details.prebid_meeting_place}
                                        icon={MapPin}
                                    />
                                    <Field
                                        label="Address"
                                        value={details.prebid_meeting_address}
                                        icon={Landmark}
                                    />
                                    <Field
                                        label="Date"
                                        value={fmtDate(
                                            details.prebid_meeting_date,
                                        )}
                                        icon={CalendarRange}
                                    />
                                </div>
                            </Section>
                        )}
                    </div>

                    <div className="flex flex-col gap-5">
                        <Section
                            title="Important Dates"
                            icon={CalendarRange}
                            amber
                        >
                            <div className="flex flex-col gap-1">
                                <DateRow
                                    label="Published"
                                    value={details.published}
                                    icon={CalendarCheck}
                                />
                                <DateRow
                                    label="Bid Opening"
                                    value={details.bid_opening}
                                    icon={CalendarClock}
                                    highlight
                                />
                                <DateRow
                                    label="Doc Download Start"
                                    value={details.doc_download_sale_start}
                                    icon={CalendarRange}
                                />
                                <DateRow
                                    label="Doc Download End"
                                    value={details.doc_download_sale_end}
                                    icon={CalendarX}
                                />
                                <DateRow
                                    label="Clarification Start"
                                    value={details.clarification_start}
                                    icon={CalendarRange}
                                />
                                <DateRow
                                    label="Clarification End"
                                    value={details.clarification_end}
                                    icon={CalendarX}
                                />
                                <DateRow
                                    label="Bid Submission Start"
                                    value={details.opening_date}
                                    icon={CalendarRange}
                                />
                                <DateRow
                                    label="Bid Submission End"
                                    value={details.closing_date}
                                    icon={CalendarX}
                                    highlight
                                />
                            </div>
                        </Section>

                        <Section title="Tender Fee Details" icon={CreditCard}>
                            <div>
                                <Field
                                    label="Tender Fee"
                                    value={details.tender_fee}
                                    icon={IndianRupee}
                                    currency
                                />
                                <Field
                                    label="Processing Fee"
                                    value={details.processing_fee}
                                    icon={IndianRupee}
                                    currency
                                />
                                <Field
                                    label="Payable To"
                                    value={details.fee_payable_to}
                                    icon={Landmark}
                                />
                                <Field
                                    label="Payable At"
                                    value={details.fee_payable_at}
                                    icon={MapPin}
                                />
                            </div>
                            <BoolField
                                label="Fee Exemption Allowed"
                                value={details.fee_exemption_allowed}
                                icon={ShieldCheck}
                            />
                        </Section>

                        <Section title="EMD Details" icon={Banknote}>
                            <div>
                                <Field
                                    label="EMD Amount"
                                    value={details.emd_amount}
                                    icon={IndianRupee}
                                    currency
                                />
                                <Field
                                    label="EMD Fee Type"
                                    value={details.emd_fee_type}
                                    icon={Tag}
                                />
                                <Field
                                    label="EMD Percentage"
                                    value={
                                        details.emd_percentage
                                            ? `${details.emd_percentage}%`
                                            : null
                                    }
                                    icon={BadgeInfo}
                                />
                                <Field
                                    label="Payable To"
                                    value={details.emd_payable_to}
                                    icon={Landmark}
                                />
                                <Field
                                    label="Payable At"
                                    value={details.emd_payable_at}
                                    icon={MapPin}
                                />
                            </div>
                            <BoolField
                                label="EMD Exemption Allowed"
                                value={details.emd_exemption}
                                icon={ShieldCheck}
                            />
                        </Section>

                        <Section title="Inviting Authority" icon={UserRound}>
                            <div>
                                <Field
                                    label="Name"
                                    value={details.name}
                                    icon={UserRound}
                                />
                                <Field
                                    label="Address"
                                    value={details.address}
                                    icon={Landmark}
                                />
                            </div>
                        </Section>
                    </div>
                </div>
            </div>

            <div className="text-center text-xs text-gray-400 py-6 border-t border-gray-200 bg-white">
                Tender ID:{" "}
                <span className="font-mono">{fmt(details.tender_id)}</span>
                {" · "}Data sourced from Rajasthan Government e-Procurement
                Portal
            </div>
        </div>
    );
};