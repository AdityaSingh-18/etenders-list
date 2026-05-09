import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Tender } from "../../context/tenderContext"
import { TendersCard } from "../tenders/TendersCard";
import { FaArrowRightLong } from "react-icons/fa6";
import axios from "axios";
import { CalendarX } from "lucide-react";

export const ClosingTodaySection = () => {
    const navigate = useNavigate();  
    
    const [closingTenders, setClosingTenders] = useState<Tender[]>([]);
    const [loadingClosingTenders, setLoadingClosingTenders] = useState<boolean>(true);

    useEffect(() => {
        const fetchClosingTodayTenders = async () => {
            try {
                setLoadingClosingTenders(true);

                const res = await axios.get(`http://${window.location.hostname}/api/tenders/closing-today`);

                setClosingTenders(res.data.data ?? []);
            } 
            catch (err) {
                console.error("Failed to fetch closing today tenders", err);
                setClosingTenders([]);
            } 
            finally {
                setLoadingClosingTenders(false);
            }
        };

        fetchClosingTodayTenders();
    }, []);
    
    return (
        <section>
            <div className="inset-0 h-20 bg-gradient-to-b from-white to-red-50" />
            <div className="bg-gradient-to-b from-red-50 to-white px-4 md:px-8 lg:px-20 pb-8 md:pb-12">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6 md:mb-10">
                        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                            Closing{" "}
                            <span className="text-transparent bg-gradient-to-r from-red-500 to-orange-500 
                                bg-clip-text">
                                Today
                            </span>
                        </h2>

                        <div className="flex justify-between items-end mt-1 md:mt-3">
                            <p className="text-slate-500 max-w-2xl text-sm md:text-lg">
                                Don't miss these tenders — submissions close today.
                            </p>
                            <button onClick={() => navigate("/tenders")} className="shrink-0 flex justify-center 
                                items-center gap-1 group text-indigo-500 font-semibold text-sm md:text-lg 
                                cursor-pointer hover:underline hover:text-indigo-600">
                                View All
                                <FaArrowRightLong className="size-4 md:size-5 group-hover:translate-x-1 
                                    transition-all duration-200"/>
                            </button>
                        </div>
                    </div>

                    <div className="shadow bg-white border-t-4 md:border-t-6 border-orange-500 rounded-3xl 
                        shadow-slate-300 md:mx-4 p-4 md:p-6 lg:p-8">
                        <div className="max-h-screen max-w-7xl overflow-y-auto mx-auto grid grid-cols-1 
                            lg:grid-cols-2 gap-4">
                            {loadingClosingTenders ? (
                                <div className="lg:col-span-2 h-full flex flex-col justify-center items-center 
                                    text-center py-16">
                                    <div className="size-12 rounded-full border-4 border-orange-200 
                                        border-t-orange-500 animate-spin mb-5" />
                                    
                                    <h3 className="text-xl md:text-2xl font-bold text-slate-800">
                                        Finding tenders closing today
                                    </h3>

                                    <p className="mt-2 max-w-md text-sm md:text-base text-slate-500 leading-relaxed">
                                        Please wait while we fetch the latest tenders that are closing today.
                                    </p>
                                </div>
                            ) : closingTenders.length === 0 ? (
                                <div className="lg:col-span-2 h-full flex flex-col justify-center items-center 
                                    text-center py-16">
                                    <div className="size-16 rounded-full bg-orange-50 border border-orange-100 
                                        flex items-center justify-center mb-5">
                                        <CalendarX className="size-8 text-orange-500" />
                                    </div>

                                    <h3 className="text-xl md:text-2xl font-bold text-slate-800">
                                        No tenders closing today
                                    </h3>

                                    <p className="mt-2 max-w-md text-sm md:text-base text-slate-500 leading-relaxed">
                                        There are currently no tenders with today's closing date. Please check 
                                        back later.
                                    </p>
                                </div>
                            ) : (
                                <TendersCard tenders={closingTenders} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
