import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Tender } from "../../types/tender";
import { getLatestTenders } from "../../services/tenderApi";
import { LatestTendersTop } from "../tenders/LatestTendersTop";
import { TendersCard } from "../tenders/TendersCard";
import { FaArrowRightLong } from "react-icons/fa6";
import { SearchX } from "lucide-react";

export const TendersSection = () => {
    const navigate = useNavigate();

    const [latestTenders, setLatestTenders] = useState<Tender[]>([]);
    const [loadingLatestTenders, setLoadingLatestTenders] = useState<boolean>(true);
    const [refreshingLatestTenders, setRefreshingLatestTenders] = useState<boolean>(true);

    const fetchLatestTenders = async (refresh = false) => {
        try {
            if (refresh) {
                setRefreshingLatestTenders(true);
            } 
            else {
                setLoadingLatestTenders(true);
            }

            const data = await getLatestTenders();
            setLatestTenders(data.data ?? []);
        } 
        catch (err) {
            console.error("Failed to fetch latest tenders", err);
            setLatestTenders([]);
        } 
        finally {
            setLoadingLatestTenders(false);
            setRefreshingLatestTenders(false);
        }
    };

    useEffect(() => {
        fetchLatestTenders();
    }, []);

    return (
        <section className="flex-1 bg-gradient-to-b from-indigo-50 to-white px-4 md:px-8 lg:px-20 py-8">
            <div className="max-w-7xl mx-auto">
                <div className="mb-6 md:mb-10">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                        Latest{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
                            Tenders
                        </span>
                    </h2>

                    <div className="flex justify-between items-end mt-1 md:mt-3">
                        <p className="text-slate-500 max-w-2xl text-sm md:text-lg">
                            Stay updated with the most recent tenders from government procurement portals.
                        </p>

                        <button type="button" onClick={() => navigate("/tenders")} className="shrink-0 flex 
                            justify-center items-center gap-1 group text-indigo-500 font-semibold text-sm 
                            md:text-lg cursor-pointer hover:underline hover:text-indigo-600"
                        >
                            View All
                            <FaArrowRightLong className="size-4 md:size-5 group-hover:translate-x-1 
                                transition-all duration-200" />
                        </button>
                    </div>
                </div>

                <div className="shadow bg-white border-t-4 md:border-t-6 border-blue-400 rounded-3xl 
                    shadow-slate-300 md:mx-4 p-4 md:px-6 lg:px-8">
                    {loadingLatestTenders ? (
                        <div className="max-w-7xl mx-auto flex flex-col justify-center items-center 
                            text-center py-16">
                            <div className="size-12 rounded-full border-4 border-blue-100 border-t-blue-500 
                                animate-spin mb-2" />

                            <h3 className="text-xl md:text-2xl font-bold text-slate-700 py-2">
                                Loading latest tenders
                            </h3>

                            <p className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed">
                                Checking for the most recent tender opportunities.
                            </p>
                        </div>
                    ) : latestTenders.length === 0 ? (
                        <div className="max-w-7xl mx-auto flex flex-col justify-center items-center 
                            text-center py-16">
                            <div className="flex items-center justify-center size-16 rounded-full 
                                bg-blue-50 border border-blue-100 mb-2">
                                <SearchX className="size-8 text-blue-500" />
                            </div>

                            <h3 className="text-xl md:text-2xl font-bold text-slate-700 py-2">
                                No latest tenders found
                            </h3>

                            <p className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed">
                                We couldn't find any latest tenders right now. Please check back later.
                            </p>
                        </div>
                    ) : (
                        <>
                            <LatestTendersTop
                                tenders={latestTenders}
                                refreshing={refreshingLatestTenders}
                                onRefresh={() => fetchLatestTenders(true)}
                            />
                            <div className="max-h-screen max-w-7xl overflow-y-auto mx-auto grid grid-cols-1 
                                lg:grid-cols-2 gap-4">
                                <TendersCard tenders={latestTenders} />
                            </div>
                        </>
                    )}
                </div>
            </div>
        </section>
    )
}
