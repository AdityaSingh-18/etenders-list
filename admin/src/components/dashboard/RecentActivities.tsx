import {
    FileText,
    Upload,
    UserPlus,
    CheckCircle2,
} from "lucide-react";

type Activity = {
    id: number;
    title: string;
    description: string;
    time: string;
    type: "application" | "document" | "tender" | "user";
};

type RecentActivityProps = {
    activities: Activity[];
};

const icons = {
    application: CheckCircle2,
    document: Upload,
    tender: FileText,
    user: UserPlus,
};

const colors = {
    application: "bg-emerald-100 text-emerald-600",
    document: "bg-blue-100 text-blue-600",
    tender: "bg-indigo-100 text-indigo-600",
    user: "bg-violet-100 text-violet-600",
};

export const RecentActivity = ({
    activities,
}: RecentActivityProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Recent Activity
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Latest actions performed in the system.
                </p>
            </div>

            <div className="space-y-5">
                {activities.map((activity) => {
                    const Icon = icons[activity.type];

                    return (
                        <div
                            key={activity.id}
                            className="flex items-start gap-4"
                        >
                            <div
                                className={`flex h-10 w-10 items-center justify-center rounded-xl ${colors[activity.type]}`}
                            >
                                <Icon size={18} />
                            </div>

                            <div className="flex-1">
                                <h4 className="font-medium text-slate-900">
                                    {activity.title}
                                </h4>

                                <p className="mt-1 text-sm text-slate-500">
                                    {activity.description}
                                </p>
                            </div>

                            <span className="text-xs text-slate-400 whitespace-nowrap">
                                {activity.time}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};