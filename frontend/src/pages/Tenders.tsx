import { Pagination } from "../components/ui/Pagination";
import { Header } from "../components/layout/Header";
import { SearchBar } from "../components/layout/SearchBar";
// import { Footer } from "../components/layout/Footer";
import { FilterSection } from "../components/layout/FilterSection";
import { SideBar } from "../components/layout/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";
import { RajasthanTenders } from "../components/cards/list/RajasthanTenders";

export const Tenders = () => {

    return (
        <div className="h-screen flex flex-col overflow-hidden">
            <Header />

            <main className="flex flex-1 overflow-hidden">
                <FilterSection />

                <div className="flex-1 flex flex-col overflow-hidden">
                    <SearchBar />

                    <div className="flex-1 px-3 py-1">
                        <RajasthanTenders />
                        <Pagination />
                    </div>
                </div>
            </main>
            <SideBar />
            <BlurEffect />
            {/*<Footer />*/}
        </div>
    );
};