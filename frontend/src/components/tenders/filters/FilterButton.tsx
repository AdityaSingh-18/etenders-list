import { ChevronDown } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type FilterButtonProps = {
    title: string;
    value: string;
    icon: LucideIcon;
    color: "blue" | "green" | "orange";
    onClick: () => void;
};

const colorClasses = {
    blue: {
        hover: "hover:border-blue-200 hover:bg-blue-50",
        icon: "bg-blue-50 text-blue-600",
    },
    green: {
        hover: "hover:border-green-200 hover:bg-green-50",
        icon: "bg-green-50 text-green-600",
    },
    orange: {
        hover: "hover:border-orange-200 hover:bg-orange-50",
        icon: "bg-orange-50 text-orange-600",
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
            className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border 
                border-slate-200 bg-white px-4 py-2 text-left outline-none transition-all 
                ${colorClasses[color].hover}`}
        >
            <span className="flex items-center gap-3">
                <span className={`flex size-8 items-center justify-center rounded-xl ${colorClasses[color].icon}`}>
                    <Icon className="size-4" />
                </span>

                <span>
                    <span className="block text-sm font-semibold text-slate-700">
                        {title}
                    </span>

                    <span className="text-xs text-slate-500">
                        {value}
                    </span>
                </span>
            </span>

            <ChevronDown className="size-4 text-slate-400" />
        </button>
    );
};