import { useEffect } from "react";
import { useTender } from "../../../context/tenderContext";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";
import { useNavigate } from "react-router-dom";

export const LatestTenders = () => {
    const navigate = useNavigate();

    const { tenders, fetchTenders } = useTender();
    const data = tenders["rajasthan"] ?? [];

    useEffect(() => {
        fetchTenders(false);
    }, []);

    return (
        <div className="h-screen overflow-y-scroll grid grid-cols md:grid-cols-2 gap-4">
            {data.map((tender, i) => {
                return (
                    <article key={i} className="group px-3 md:px-4 lg:px-8 py-4 border border-slate-200 bg-white 
                        rounded-2xl shadow-md shadow-slate-200">
                        <div className="flex items-center justify-between mx-2 mb-3">
                            <div className="flex justify-center items-center gap-3 text-sm font-medium">
                                <div className="px-2 py-1 rounded-lg bg-orange-100 text-orange-500 border border-orange-400">
                                    Goods
                                </div>
                                <div className="px-2 py-1 rounded-lg bg-purple-100 text-purple-500 border border-purple-400">
                                    EPROC
                                </div>
                            </div>

                            <div className="flex flex-col justify-center items-center text-slate-600">
                                <span className="text-3xl font-bold text-green-500">
                                    7
                                </span>
                                <div className="text-sm text-slate-500 font-medium">
                                    Days Left
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col justify-between gap-6 px-2">
                            <div className="space-y-2">
                                <p className="text-sm tracking-wide text-slate-400 uppercase">
                                    Title
                                </p>
                                <h2 className="h-24 text-slate-700 line-clamp-4 text-[17px] md:text-lg 
                                    font-semibold leading-snug group-hover:text-indigo-500 transition-colors">
                                    {tender.title}
                                </h2>
                            </div>

                            <div className="h-20">
                                <p className="text-xs mb-2 text-slate-400 uppercase tracking-wide">
                                    Ministry and Department
                                </p>

                                <p className="text-sm md:text-base text-slate-600 break-words leading-snug">
                                    {tender.ministry_name}
                                </p>
                                <p className="text-sm md:text-base text-slate-600 break-words leading-snug">
                                    {tender.department_name}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-around border-t border-slate-100 py-3 gap-5 px-5 md:px-6">
                            <div className="flex flex-col items-center space-y-1">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">
                                    Start Date
                                </p>
                                <p className="text-sm md:text-base text-center font-semibold text-green-600">
                                    {formatDateAndTime(tender.start_date)}
                                </p>
                            </div>

                            <div className="flex flex-col items-center space-y-1">
                                <p className="text-xs text-slate-500 uppercase tracking-wide">
                                    End Date
                                </p>
                                <p className="text-sm md:text-base text-center font-semibold text-red-500">
                                    {formatDateAndTime(tender.end_date)}
                                </p>
                            </div>
                        </div>

                        <div className="mx-4">
                            <button onClick={() => navigate(`/rajasthan-tenders/${tender.id}`)}
                                className="w-full py-3 my-2 text-white rounded-xl font-semibold text-sm bg-blue-600 
                                    cursor-pointer active:scale-95 transition-all duration-100"
                            >
                                View More Details
                            </button>
                        </div>
                    </article>
                );
            })}
        </div>
    );
};
