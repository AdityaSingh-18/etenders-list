import { SideBar } from "../components/SideBar";
import { MainHeader } from "../components/MainHeader";
import { TenderCard } from "../components/TenderCard";

export const Home = () => {

    return (
        <>
            <div className="flex min-h-screen overflow-hidden bg-slate-100">
                <SideBar />
                <main className="h-screen flex-1 overflow-y-auto px-6 py-4">
                    <MainHeader />
                    <TenderCard />
                </main>
            </div>
        </>
    )
}
