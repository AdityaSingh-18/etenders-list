import { useEffect } from "react";
import { useTenderStore } from "../store/useTenderStore";
import { Header } from "../components/common/Header";
import { FilterSection } from "../components/tenders/filters/FilterSection";
import { SimpleSkeleton } from "../components/skeletons/TendersSkeleton";
import { SearchBar } from "../components/common/SearchBar";
import { SortTenders } from "../components/tenders/SortTenders";
import { TendersCard } from "../components/tenders/TendersCard";
import { Pagination } from "../components/tenders/Pagination";
import { SideBar } from "../components/common/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";
import { Footer } from "../components/common/Footer";
import { SearchX } from "lucide-react";

export const Tenders = () => {
    const tenders = useTenderStore((state) => state.tenders);
    const fetchTenders = useTenderStore((state) => state.fetchTenders);
    const loading = useTenderStore((state) => state.loading);

    useEffect(() => {
        fetchTenders({ page: 1 });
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

                    <div className="flex-1 border-b-2 border-slate-200 px-3 md:px-4">
                        <div className="mx-auto flex min-h-[70vh] w-full max-w-7xl flex-col">
                            <div className="flex flex-1 flex-col">
                                {loading ? (
                                    <div className="space-y-4 pt-4">
                                        <SimpleSkeleton />
                                    </div>
                                ) : tenders.length > 0 ? (
                                    <div className="space-y-4">
                                        <SortTenders />

                                        <section aria-label="Tender results" className="grid grid-cols-1 gap-4">
                                            <TendersCard tenders={tenders} />
                                        </section>
                                    </div>
                                ) : (
                                    <div className="flex flex-1 w-full items-center justify-center rounded-3xl border border-slate-200 
                                        bg-white px-6 py-10 text-center shadow-md shadow-slate-200"
                                    >
                                            <div className="flex max-w-md flex-col items-center justify-center">
                                                <div className="mb-4 flex size-16 items-center justify-center rounded-full border 
                                                    border-blue-100 bg-blue-50"
                                                >
                                                    <SearchX className="size-8 text-blue-500" />
                                                </div>

                                                <h3 className="text-xl font-bold text-slate-700 md:text-2xl">
                                                    No tenders found
                                                </h3>

                                                <p className="mt-2 text-sm leading-relaxed text-slate-500 md:text-base">
                                                    We couldn't find any tenders matching your current filters. Try adjusting your search or clearing filters.
                                                </p>
                                            </div>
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