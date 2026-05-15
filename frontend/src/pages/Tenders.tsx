import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { defaultTenderFilters, useTenderStore } from "../store/useTenderStore";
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
import { SearchX, X } from "lucide-react";

export const Tenders = () => {
    const [searchParams] = useSearchParams();
    const queryFromUrl = searchParams.get("q") || "";

    const tenders = useTenderStore((state) => state.tenders);
    const fetchTenders = useTenderStore((state) => state.fetchTenders);

    const searchQuery = useTenderStore((state) => state.searchQuery);
    const setSearch = useTenderStore((state) => state.setSearch);
    const setSearchQuery = useTenderStore((state) => state.setSearchQuery);

    const clearSearchQuery = useTenderStore((state) => state.clearSearchQuery);
    const loading = useTenderStore((state) => state.loading);
    const error = useTenderStore((state) => state.error);

    useEffect(() => {
        fetchTenders({ page: 1 });
    }, [fetchTenders]);

    useEffect(() => {
        if (queryFromUrl) {
            setSearchQuery(queryFromUrl);

            fetchTenders({
                page: 1,
                searchQuery: queryFromUrl,
            });
        }
    }, [queryFromUrl]);

    const handleClear = () => {
        clearSearchQuery();
        setSearch("");
        fetchTenders({
            page: 1,
            tenderFilters: defaultTenderFilters,
        });
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex flex-1">
                <FilterSection />

                <div className="flex-1 flex flex-col bg-gray-100/70">
                    <div className="w-full max-w-3xl mx-auto flex flex-col gap-3 px-3 pt-3">
                        <SearchBar />
                        {searchQuery && (
                            <div
                                className="flex items-start justify-between gap-3 rounded-lg border 
                                    border-indigo-100 bg-indigo-100 px-4 py-1"
                            >
                                <p className="line-clamp-1 break-words text-sm text-indigo-600">
                                    Showing results for{" "}
                                    <span className="font-semibold text-base text-indigo-700">
                                        "{searchQuery}"
                                    </span>
                                </p>

                                <button
                                    type="button"
                                    onClick={() => handleClear()}
                                    className="shrink-0 rounded-full p-1 text-indigo-600 transition-colors 
                                        hover:bg-indigo-200 cursor-pointer"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 border-b-2 border-slate-200 px-3 md:px-4">
                        <div className="mx-auto flex min-h-[70vh] w-full max-w-7xl flex-col">
                            <div className="flex flex-1 flex-col">
                                {loading ? (
                                    <div className="space-y-4">
                                        <SimpleSkeleton />
                                    </div>
                                ) : (
                                    <>
                                        <div className="pb-2">
                                            <SortTenders />
                                        </div>

                                        {error ? (
                                            <div
                                                className="flex flex-1 w-full items-center justify-center rounded-3xl border 
                                                border-red-200 bg-white px-6 py-10 text-center shadow-lg shadow-slate-200"
                                            >
                                                <div className="flex max-w-md flex-col items-center justify-center">
                                                    <div
                                                        className="mb-4 flex size-16 items-center justify-center rounded-full 
                                                        border border-red-100 bg-red-50"
                                                    >
                                                        <SearchX className="size-8 text-red-500" />
                                                    </div>

                                                    <h3 className="text-xl font-bold text-slate-700 md:text-2xl">
                                                        Unable to load tenders
                                                    </h3>

                                                    <p className="mt-2 text-sm leading-relaxed text-slate-500 md:text-base">
                                                        {error}
                                                    </p>

                                                    <button
                                                        type="button"
                                                        onClick={() => fetchTenders({ page: 1 })}
                                                        className="mt-5 rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold 
                                                        text-white transition hover:bg-indigo-700 cursor-pointer"
                                                    >
                                                        Try again
                                                    </button>
                                                </div>
                                            </div>
                                        ) : tenders.length > 0 ? (
                                            <section aria-label="Tender results" className="grid grid-cols-1 gap-4">
                                                <TendersCard tenders={tenders} />
                                            </section>
                                        ) : (
                                            <div
                                                className="flex flex-1 w-full items-center justify-center rounded-3xl border 
                                                border-slate-200 bg-white px-6 py-10 text-center shadow-lg shadow-slate-200"
                                            >
                                                <div className="flex max-w-md flex-col items-center justify-center">
                                                    <div
                                                        className="mb-4 flex size-16 items-center justify-center rounded-full 
                                                        border border-blue-100 bg-blue-50"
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
                                    </>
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
