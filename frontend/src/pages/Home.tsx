import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/SideBar";
import { GemCard } from "../components/GemCard";
import { EtendersCard } from "../components/EtendersCard";
import { EprocCard } from "../components/EprocCard";

export const Home = () => {
    const { currentTender } = useTender();

    return (
        <div className="flex min-h-screen overflow-hidden bg-slate-100">
            <SideBar />
            <main className="h-screen flex-1 overflow-y-auto">
                <div className="mx-6">
                    {currentTender === "gem" && <GemCard />}
                    {currentTender === "etenders" && <EtendersCard />}
                    {currentTender === "eproc" && <EprocCard />}
                </div>
            </main>
        </div>
    )
}
