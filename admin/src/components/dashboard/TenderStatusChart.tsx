import {
    ArcElement,
    Chart as ChartJS,
    Legend,
    Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

type TenderStatusChartProps = {
    active: number;
    closed: number;
    cancelled?: number;
};

export const TenderStatusChart = ({
    active,
    closed,
    cancelled = 0,
}: TenderStatusChartProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Tender Status
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Distribution of tenders by their current status.
                </p>
            </div>

            <div className="mx-auto h-72 max-w-xs">
                <Doughnut
                    data={{
                        labels: ["Active", "Closed", "Cancelled"],
                        datasets: [
                            {
                                data: [
                                    active,
                                    closed,
                                    cancelled,
                                ],
                                backgroundColor: [
                                    "#22c55e",
                                    "#ef4444",
                                    "#f59e0b",
                                ],
                                borderWidth: 0,
                                hoverOffset: 8,
                            },
                        ],
                    }}
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: "72%",

                        plugins: {
                            legend: {
                                position: "bottom",
                                labels: {
                                    usePointStyle: true,
                                    pointStyle: "circle",
                                    padding: 20,
                                    font: {
                                        size: 13,
                                    },
                                },
                            },
                        },
                    }}
                />
            </div>
        </div>
    );
};