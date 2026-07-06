import {
    CheckCircle2,
    FileText,
    Users,
    ClipboardList,
} from "lucide-react";

import { StatsCard } from "../components/ui/StatsCard";
import { TenderTimeline } from "../components/dashboard/TenderTimeline";
import { TenderStatusChart } from "../components/dashboard/TenderStatusChart";
import { TenderSourcesChart } from "../components/dashboard/TenderSourceChart";
import { RecentActivity } from "../components/dashboard/RecentActivities";
import { ApplicationsTrend } from "../components/dashboard/ApplicationTrends";

export const Dashboard = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">
                    Dashboard
                </h1>
                <p className="mt-2 text-slate-500">
                    Overview of tenders, applications and platform activity.
                </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                <StatsCard
                    title="Total Tenders"
                    value={12486}
                    icon={FileText}
                    change="+154 this week"
                />

                <StatsCard
                    title="Active Tenders"
                    value={3861}
                    icon={CheckCircle2}
                    iconColor="bg-emerald-100 text-emerald-600"
                />

                <StatsCard
                    title="Total Users"
                    value={741}
                    icon={Users}
                    iconColor="bg-violet-100 text-violet-600"
                    change="+12 today"
                />

                <StatsCard
                    title="Completed Applications"
                    value={193}
                    icon={ClipboardList}
                    iconColor="bg-sky-100 text-sky-600"
                />
            </div>

            <TenderTimeline 
                labels={[
                    "1 Jul",
                    "2 Jul",
                    "3 Jul",
                    "4 Jul",
                    "5 Jul",
                    "6 Jul",
                    "7 Jul",
                ]}
                data={[12, 18, 9, 22, 28, 25, 30]}
            />

            <TenderSourcesChart 
                labels={[
                    "GeM",
                    "CPWD",
                    "Railways",
                    "NTPC",
                    "BHEL",
                    "ONGC",
                ]}
                data={[520, 410, 380, 240, 180, 120]}
            />

            <TenderStatusChart
                active={3840}
                closed={8213}
                cancelled={147}
            />

            <RecentActivity
                activities={[
                    {
                        id: 1,
                        title: "New application received",
                        description: "Rahul Sharma applied for Bridge Construction Tender.",
                        time: "2 min ago",
                        type: "application",
                    },
                    {
                        id: 2,
                        title: "Documents uploaded",
                        description: "BOQ.pdf uploaded for Solar Plant Tender.",
                        time: "15 min ago",
                        type: "document",
                    },
                    {
                        id: 3,
                        title: "Tender imported",
                        description: "24 tenders imported from GeM.",
                        time: "1 hour ago",
                        type: "tender",
                    },
                    {
                        id: 4,
                        title: "New user registered",
                        description: "Amit Kumar created an account.",
                        time: "3 hours ago",
                        type: "user",
                    },
                ]}   
            />

            <ApplicationsTrend
                labels={[
                    "1 Jul",
                    "2 Jul",
                    "3 Jul",
                    "4 Jul",
                    "5 Jul",
                    "6 Jul",
                    "7 Jul",
                ]}
                pending={[12, 18, 16, 14, 19, 15, 10]}
                completed={[4, 8, 12, 15, 18, 22, 26]}
            />
        </div>
    );
};