import type { LucideIcon } from "lucide-react";

type StatsCardProps = {
    title: string;
    value: number | string;
    icon: LucideIcon;
    iconColor?: string;
    change?: string;
    changeType?: "increase" | "decrease" | "neutral";
};

export const StatsCard = ({
    title,
    value,
    icon: Icon,
    iconColor = "bg-indigo-100 text-indigo-600",
    change,
    changeType = "neutral",
}: StatsCardProps) => {
    const changeColor = {
        increase: "text-emerald-600",
        decrease: "text-red-600",
        neutral: "text-slate-500",
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
            <div className="flex items-start justify-between">
                <div>
                    <p className="font-medium text-slate-500">
                        {title}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-800">
                        {value}
                    </h2>

                    {change && (
                        <p
                            className={`mt-2 text-sm font-medium ${changeColor[changeType]}`}
                        >
                            {change}
                        </p>
                    )}
                </div>

                <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconColor}`}
                >
                    <Icon size={22} />
                </div>
            </div>
        </div>
    );
};