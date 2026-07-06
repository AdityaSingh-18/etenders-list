import {
    CategoryScale,
    Chart as ChartJS,
    Filler,
    Legend,
    LineElement,
    LinearScale,
    PointElement,
    Title,
    Tooltip,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

type ApplicationsTrendProps = {
    labels: string[];
    pending: number[];
    completed: number[];
};

export const ApplicationsTrend = ({
    labels,
    pending,
    completed,
}: ApplicationsTrendProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Applications Trend
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Pending and completed applications over the last 30 days.
                </p>
            </div>

            <div className="h-80">
                <Line
                    options={{
                        responsive: true,
                        maintainAspectRatio: false,

                        interaction: {
                            mode: "index",
                            intersect: false,
                        },

                        plugins: {
                            legend: {
                                position: "top",
                                align: "end",
                                labels: {
                                    usePointStyle: true,
                                    pointStyle: "circle",
                                },
                            },
                        },

                        elements: {
                            line: {
                                tension: 0.35,
                                borderWidth: 3,
                            },
                            point: {
                                radius: 0,
                                hoverRadius: 5,
                            },
                        },

                        scales: {
                            x: {
                                grid: {
                                    display: false,
                                },
                                ticks: {
                                    color: "#64748b",
                                },
                            },
                            y: {
                                beginAtZero: true,
                                ticks: {
                                    precision: 0,
                                    color: "#64748b",
                                },
                                grid: {
                                    color: "#e2e8f0",
                                },
                            },
                        },
                    }}
                    data={{
                        labels,
                        datasets: [
                            {
                                label: "Pending",
                                data: pending,
                                borderColor: "#f59e0b",
                                backgroundColor: "rgba(245,158,11,0.12)",
                                fill: true,
                            },
                            {
                                label: "Completed",
                                data: completed,
                                borderColor: "#10b981",
                                backgroundColor: "rgba(16,185,129,0.10)",
                                fill: true,
                            },
                        ],
                    }}
                />
            </div>
        </div>
    );
};