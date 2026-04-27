import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/GemTendersCard";
import { CentralTendersCard } from "../components/cards/CentralTendersCard";
import { RajasthanTendersCard } from "../components/cards/RajasthanTendersCard";
import { GemSkeleton } from "../components/skeletons/GemSkeleton";
import { SimpleSkeleton } from "../components/skeletons/SimpleSkeleton";

export const Home = () => {
    const { currentTender, tenders, loading } = useTender();
    
    const data = tenders[currentTender] ?? [];

    const SkeletonMap = {
        gem: GemSkeleton,
        central: SimpleSkeleton,
        rajasthan: SimpleSkeleton
    };

    const Skeleton = SkeletonMap[currentTender] ?? GemSkeleton;

    return (
        <div className="flex min-h-screen overflow-hidden bg-slate-100">
            <SideBar />
            <main className="h-screen flex-1 overflow-y-auto">
                <div className="mx-6 my-4">
                    {loading ? (
                        <Skeleton />
                    ) : (
                        <>
                            {currentTender === "gem" && <GemTendersCard data={data}/>}
                            {currentTender === "central" && <CentralTendersCard data={data}/>}
                            {currentTender === "rajasthan" && <RajasthanTendersCard data={data}/>}
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
