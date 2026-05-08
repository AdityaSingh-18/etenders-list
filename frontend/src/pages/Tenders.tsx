import { Pagination } from "../components/ui/Pagination";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { FilterSection } from "../components/layout/FilterSection";
import { SideBar } from "../components/layout/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";
import { TendersCard } from "../components/cards/list/TendersCard";
import { FilterTenders } from "../components/ui/FilterTenders";
import { SearchBar } from "../components/layout/SearchBar";
import { useTender } from "../context/tenderContext";

export const Tenders = () => {
    const { tenders } = useTender();

    return (
        <div className="flex flex-col">
            <Header />

            <main className="flex flex-1">
                <FilterSection />

                <div className="flex-1 flex flex-col bg-gray-100">
                    <div className="w-full max-w-3xl mx-auto flex flex-col gap-3 p-3">
                        <SearchBar />
                    </div>

                    <div className="flex-1 px-4 border-b-2 border-slate-200">
                        <div className="min-h-[65vh]">
                            {tenders.length > 0 
                                ? 
                                    <>
                                        <FilterTenders />
                                        <article className="grid grid-rows gap-4">
                                            <TendersCard />
                                        </article>
                                    </>
                                : <div className="min-h-[60vh] text-2xl text-slate-600 font-semibold flex 
                                    justify-center items-center">
                                        No Tenders Found
                                  </div>
                            }
                        </div>
                        {tenders.length > 0 ? <Pagination /> : ""}
                    </div>
                </div>
            </main>
            <SideBar />
            <BlurEffect />
            <Footer />
        </div>
    );
};