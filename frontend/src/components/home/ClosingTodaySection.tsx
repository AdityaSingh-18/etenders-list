import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Tender } from "../../types/tender";
import { getClosingTodayTenders } from "../../services/tenderApi";
import { TendersCard } from "../tenders/TendersCard";
import { FaArrowRightLong } from "react-icons/fa6";
import { CalendarX } from "lucide-react";
import { useTenderStore } from "../../store/useTenderStore";

export const ClosingTodaySection = () => {
    const navigate = useNavigate();  
    
    const handleQuickFilter = useTenderStore((state) => state.handleQuickFilter);

    const [closingTenders, setClosingTenders] = useState<Tender[]>([]);
    const [loadingClosingTenders, setLoadingClosingTenders] = useState<boolean>(true);
    const [closingTendersError, setClosingTendersError] = useState<string | null>(null);

    const fetchClosingTodayTenders = async () => {
        try {
            setLoadingClosingTenders(true);
            setClosingTendersError(null);

            const response = await getClosingTodayTenders();

            if (!response.success) {
                setClosingTenders([]);
                setClosingTendersError(
                    response.message || "Unable to load closing today tenders."
                );
                return;
            }

            setClosingTenders(response.data ?? []);
        } 
        catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : "Unable to load closing today tenders right now.";

            setClosingTenders([]);
            setClosingTendersError(message);
        } 
        finally {
            setLoadingClosingTenders(false);
        }
    };

    useEffect(() => {
        fetchClosingTodayTenders();
    }, []);

    const showAllClosing = async () => {
        handleQuickFilter("closing");
        navigate("/tenders");
    }
    
    return (
        <section>
            <div className="inset-0 h-20 bg-gradient-to-b from-white to-red-50" />
            <div className="bg-gradient-to-b from-red-50 to-white md:px-8 lg:px-20 pb-8 md:pb-12">
                <div className="max-w-7xl mx-auto">
                    <div className="px-4 mb-6 md:mb-10">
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
                            
                            <button 
                                type="button" 
                                onClick={() => showAllClosing()} 
                                className="shrink-0 flex justify-center 
                                items-center gap-1 group text-indigo-500 font-semibold text-sm md:text-lg 
                                cursor-pointer hover:underline hover:text-indigo-600">
                                View All
                                <FaArrowRightLong className="size-4 md:size-5 group-hover:translate-x-1 
                                    transition-all duration-200"/>
                            </button>
                        </div>
                    </div>

                    <div className="shadow bg-white border-t-4 md:border-t-6 border-orange-500 rounded-3xl 
                        shadow-slate-300 p-3 md:p-6 lg:p-8">
                        {loadingClosingTenders ? (
                            <div className="max-w-7xl mx-auto flex flex-col justify-center items-center 
                                text-center py-16">
                                <div className="size-12 rounded-full border-4 border-orange-100 
                                    border-t-orange-500 animate-spin mb-2" />
                                
                                <h3 className="text-xl md:text-2xl font-bold text-slate-700 py-2">
                                    Finding tenders closing today
                                </h3>

                                <p className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed">
                                    Please wait while we fetch the latest tenders that are closing today.
                                </p>
                            </div>
                        ) : closingTendersError ? (
                            <div className="max-w-7xl mx-auto flex flex-col justify-center items-center text-center py-16">
                                <div className="flex items-center justify-center size-16 rounded-full bg-red-50 border border-red-100 mb-2">
                                    <CalendarX className="size-8 text-red-500" />
                                </div>

                                <h3 className="text-xl md:text-2xl font-bold text-slate-700 py-2">
                                    Unable to load closing tenders
                                </h3>

                                <p className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed">
                                    {closingTendersError}
                                </p>

                                 <button
                                    type="button"
                                    onClick={() => fetchClosingTodayTenders()}
                                    className="mt-5 rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white 
                                    transition hover:bg-orange-600 cursor-pointer"
                                >
                                    Try again
                                </button>
                            </div>
                        ) : closingTenders.length === 0 ? (
                            <div className="max-w-7xl mx-auto flex flex-col justify-center items-center 
                            text-center py-16">
                                <div className="flex items-center justify-center size-16 rounded-full 
                                    bg-orange-50 border border-orange-100 mb-2">
                                    <CalendarX className="size-8 text-orange-500" />
                                </div>

                                <h3 className="text-xl md:text-2xl font-bold text-slate-700 py-2">
                                    No tenders closing today
                                </h3>

                                <p className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed">
                                    There are currently no tenders with today's closing date. Please check 
                                    back later.
                                </p>
                            </div>
                        ) : (
                            <div className="max-h-screen max-w-7xl overflow-y-auto mx-auto grid grid-cols-1 
                                lg:grid-cols-2 gap-4 pb-2 [&::-webkit-scrollbar]:w-1 
                                [&::-webkit-scrollbar]:md:w-1.5 
                                [&::-webkit-scrollbar-track]:bg-transparent
                                [&::-webkit-scrollbar-thumb]:bg-orange-500  
                                [&::-webkit-scrollbar-thumb]:rounded-full
                                hover:[&::-webkit-scrollbar-thumb]:to-orange-700">
                                <TendersCard tenders={closingTenders} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};
