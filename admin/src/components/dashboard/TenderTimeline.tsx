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

type TenderTimelineProps = {
    labels: string[];
    data: number[];
};

export const TenderTimeline = ({
    labels,
    data,
}: TenderTimelineProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">
                        Tender Timeline
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Tenders imported over the last 30 days.
                    </p>
                </div>
            </div>

            <div className="h-96">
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
                                display: false,
                            },

                            tooltip: {
                                backgroundColor: "#1e293b",
                                padding: 12,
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
                                    color: "#64748b",
                                    precision: 0,
                                },

                                grid: {
                                    color: "#e2e8f0",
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
                    }}
                    data={{
                        labels,

                        datasets: [
                            {
                                label: "Tenders",

                                data,

                                borderColor: "#4f46e5",

                                backgroundColor: "rgba(79,70,229,0.12)",

                                fill: true,
                            },
                        ],
                    }}
                />
            </div>
        </div>
    );
};