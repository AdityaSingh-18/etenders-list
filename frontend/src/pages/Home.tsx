import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/GemTendersCard";
import { CentralTendersCard } from "../components/cards/CentralTendersCard";
import { RajasthanTendersCard } from "../components/cards/RajasthanTendersCard";

export const Home = () => {
    const { currentTender } = useTender();

    return (
        <div className="flex min-h-screen overflow-hidden bg-slate-100">
            <SideBar />
            <main className="h-screen flex-1 overflow-y-auto">
                <div className="mx-6 my-4">
                    {currentTender === "gem" && <GemTendersCard />}
                    {currentTender === "central" && <CentralTendersCard />}
                    {currentTender === "rajasthan" && <RajasthanTendersCard />}
                </div>
            </main>
        </div>
    )
}
