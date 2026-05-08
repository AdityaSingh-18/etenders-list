import { FaArrowRightLong } from "react-icons/fa6";
import { LatestTendersTop } from "../tenders/LatestTendersTop";
import { useNavigate } from "react-router-dom";
import { TendersCard } from "../tenders/TendersCard";

export const TendersSection = () => {

    const navigate = useNavigate();
    return (
        <section className="flex-1 min-h-screen bg-gradient-to-b from-indigo-50 to-white px-4 md:px-8 lg:px-20 md:py-6">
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
                        <button onClick={() => navigate("/tenders")} className="shrink-0 flex justify-center 
                            items-center gap-1 group text-indigo-500 font-semibold text-sm md:text-lg 
                            cursor-pointer hover:underline  hover:text-indigo-600">
                            View All
                            <FaArrowRightLong className="size-4 md:size-5 group-hover:translate-x-1 
                                transition-all duration-200"/>
                        </button>
                    </div>
                </div>

                <div className="shadow bg-white border-t-4 md:border-t-6 border-blue-400 rounded-3xl 
                    shadow-slate-300 md:mx-4 p-4 md:px-6 lg:px-8">
                    <LatestTendersTop />
                    <div className="h-screen max-w-7xl overflow-y-scroll mx-auto grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <TendersCard />
                    </div>
                </div>
            </div>
        </section>
    )
}
