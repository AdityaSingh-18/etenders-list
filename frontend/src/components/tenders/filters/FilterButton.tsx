import { ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type FilterButtonProps = {
    title: string;
    value: string;
    icon: LucideIcon;
    color: "orange" | "teal" | "blue" | "green";
    onClick: () => void;
};

const colorClasses = {
    orange: {
        hover: "hover:border-orange-200 hover:bg-orange-50",
        icon: "bg-orange-50 text-orange-600",
    },
    teal: {
        hover: "hover:border-teal-200 hover:bg-teal-50",
        icon: "bg-teal-50 text-teal-600",
    },
    blue: {
        hover: "hover:border-blue-200 hover:bg-blue-50",
        icon: "bg-blue-50 text-blue-600",
    },
    green: {
        hover: "hover:border-green-200 hover:bg-green-50",
        icon: "bg-green-50 text-green-600",
    },
};

export const FilterButton = ({
    title,
    value,
    icon: Icon,
    color,
    onClick,
}: FilterButtonProps) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex w-full cursor-pointer items-center justify-between rounded-xl border 
                border-slate-200 bg-white px-4 py-2 text-left outline-none transition-all 
                ${colorClasses[color].hover}`}
        >
            <span className="flex items-center gap-3">
                <span className={`flex size-8 items-center justify-center rounded-lg ${colorClasses[color].icon}`}>
                    <Icon className="size-4" />
                </span>

                <div className="flex flex-col gap-1">
                    <h2 className="text-sm font-semibold text-slate-700">
                        {title}
                    </h2>

                    <p className="text-xs text-slate-500">
                        {value}
                    </p>
                </div>
            </span>

            <ChevronDown className="size-4 text-slate-400" />
        </button>
    );
};
