import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Tooltip,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
);

type TenderSourcesChartProps = {
    labels: string[];
    data: number[];
};

export const TenderSourcesChart = ({
    labels,
    data,
}: TenderSourcesChartProps) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                    Tender Sources
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                    Number of tenders imported from each source.
                </p>
            </div>

            <div className="h-72">
                <Bar
                    data={{
                        labels,
                        datasets: [
                            {
                                label: "Tenders",
                                data,
                                backgroundColor: "#4f46e5",
                                borderRadius: 8,
                                borderSkipped: false,
                                barThickness: 18,
                            },
                        ],
                    }}
                    options={{
                        indexAxis: "y",
                        responsive: true,
                        maintainAspectRatio: false,

                        plugins: {
                            legend: {
                                display: false,
                            },
                        },

                        scales: {
                            x: {
                                beginAtZero: true,

                                grid: {
                                    color: "#e2e8f0",
                                },

                                ticks: {
                                    precision: 0,
                                    color: "#64748b",
                                },
                            },

                            y: {
                                grid: {
                                    display: false,
                                },

                                ticks: {
                                    color: "#475569",
                                },
                            },
                        },
                    }}
                />
            </div>
        </div>
    );
};