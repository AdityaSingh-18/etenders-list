import { useMemo } from "react";
import {
    Bell,
    CalendarDays,
    ChevronDown,
    Menu,
} from "lucide-react";

type TopbarProps = {
    onMenuPress: () => void;
};

export const Topbar = ({ onMenuPress }: TopbarProps) => {
    const admin = JSON.parse(localStorage.getItem("admin") ?? "{}");

    const today = useMemo(
        () =>
            new Intl.DateTimeFormat("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            }).format(new Date()),
        []
    );

    return (
        <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white/80 px-4 backdrop-blur-md sm:px-6 lg:px-8">
            <div className="flex items-center gap-4">
                <button
                    type="button"
                    onClick={onMenuPress}
                    className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={22} />
                </button>

                <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600 md:flex">
                    <CalendarDays size={16} className="text-indigo-600" />
                    <span>{today}</span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    className="relative rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                    <Bell size={20} />

                    <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-white" />
                </button>

                <button
                    type="button"
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 transition hover:bg-slate-50"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-sm font-semibold text-white">
                        {(admin.name ?? "A")
                            .split(" ")
                            .map((word: string) => word[0])
                            .join("")
                            .slice(0, 2)}
                    </div>

                    <div className="hidden text-left sm:block">
                        <p className="font-semibold text-slate-900">
                            {admin.name ?? "Admin"}
                        </p>

                        <p className="text-xs text-slate-500">
                            {admin.role ?? "Administrator"}
                        </p>
                    </div>

                    <ChevronDown
                        size={16}
                        className="hidden text-slate-400 sm:block"
                    />
                </button>
            </div>
        </header>
    );
};