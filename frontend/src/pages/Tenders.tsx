import { useEffect } from "react";
import { useTender } from "../context/tenderContext";
import { Header } from "../components/common/Header";
import { FilterSection } from "../components/tenders/FilterSection";
import { SearchBar } from "../components/common/SearchBar";
import { SortTenders } from "../components/tenders/SortTenders";
import { TendersCard } from "../components/tenders/TendersCard";
import { Pagination } from "../components/tenders/Pagination";
import { SideBar } from "../components/common/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";
import { Footer } from "../components/common/Footer";

export const Tenders = () => {
    const { tenders, fetchTenders, loading } = useTender();

    useEffect(() => {
        fetchTenders(false);
    }, [fetchTenders]);

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex flex-1">
                <FilterSection />

                <div className="flex-1 flex flex-col bg-gray-100/70">
                    <div className="w-full max-w-3xl mx-auto flex flex-col gap-3 p-3">
                        <SearchBar />
                    </div>

                    <div className="flex-1 px-4 border-b-2 border-slate-200 px-3 md:px-4">
                        <div className="mx-auto w-full max-w-7xl">
                            <div className="min-h-[65vh]">
                                {loading ? (
                                    <div className="min-h-[60vh] flex justify-center items-center text-2xl 
                                        text-slate-600 font-semibold">
                                        Loading tenders...
                                    </div>
                                ) : tenders.length > 0 ? (
                                    <div className="space-y-4">
                                        <SortTenders />

                                        <section aria-label="Tender results" className="grid grid-cols-1 gap-4">
                                            <TendersCard tenders={tenders} />
                                        </section>
                                    </div>
                                ) : (
                                    <div className="min-h-[60vh] flex justify-center items-center text-2xl 
                                        text-slate-600 font-semibold">
                                        No Tenders Found
                                    </div>
                                )}
                            </div>
                            
                            {!loading && tenders.length > 0 && <Pagination />}
                        </div>
                    </div>
                </div>
            </main>

            <SideBar />
            <BlurEffect />
            <Footer />
        </div>
    );
};