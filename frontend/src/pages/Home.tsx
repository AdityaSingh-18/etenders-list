import { SideBar } from "../components/SideBar";
import { TenderCard } from "../components/TenderCard";

export const Home = () => {

    return (
        <>
            <div className="flex min-h-screen overflow-hidden bg-slate-100">
                <SideBar />
                <main className="h-screen flex-1 overflow-y-auto">
                    <div className="mx-6">
                        <TenderCard />
                    </div>
                </main>
            </div>
        </>
    )
}
