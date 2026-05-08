import { Pagination } from "../components/ui/Pagination";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { FilterSection } from "../components/layout/FilterSection";
import { SideBar } from "../components/layout/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";
import { TendersCard } from "../components/cards/list/TendersCard";
import { FilterTenders } from "../components/ui/FilterTenders";
import { TendersSearchBar } from "../components/layout/TendersSearchBar";

export const Tenders = () => {

    return (
        <div className="flex flex-col">
            <Header />

            <main className="flex flex-1">
                <FilterSection />

                <div className="flex-1 flex flex-col bg-gray-100">
                    <TendersSearchBar />

                    <div className="flex-1 px-4 border-b-2 border-slate-200">
                        <div>
                            <FilterTenders />
                            <TendersCard />
                        </div>
                        <Pagination />
                    </div>
                </div>
            </main>
            <SideBar />
            <BlurEffect />
            <Footer />
        </div>
    );
};