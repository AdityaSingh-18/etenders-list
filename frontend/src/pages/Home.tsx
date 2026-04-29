import { useEffect } from "react";
import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/list/GemTenders";
import { CentralTendersCard } from "../components/cards/list/CentralTenders";
import { RajasthanTendersCard } from "../components/cards/list/RajasthanTenders";
import { GemSkeleton } from "../components/skeletons/list/GemSkeleton";
import { SimpleSkeleton } from "../components/skeletons/list/SimpleSkeleton";
import { Pagination } from "../components/ui/Pagination";

export const Home = () => {
    const {
        currentTender,
        tenders,
        currentPage,
        setCurrentPage,
        loading,
        refresh,
        filterTenders,
        fetchTenders
    } = useTender();

    const { sortBy, orderBy } = filterTenders[currentTender];
    const data = tenders[currentTender] ?? [];

    useEffect(() => {
        fetchTenders(refresh);
    }, [currentTender, currentPage, sortBy, orderBy]);

    useEffect(() => {
        setCurrentPage(prev => ({
            ...prev,
            [currentTender]: 1
        }));
    }, [currentTender, sortBy, orderBy]);

    const SkeletonMap = {
        gem: GemSkeleton,
        central: SimpleSkeleton,
        rajasthan: SimpleSkeleton
    };

    const Skeleton = SkeletonMap[currentTender] ?? GemSkeleton;

    return (
        <div className="flex min-h-screen bg-slate-100 overflow-hidden">
            <SideBar />
            <main className="h-screen flex-1 overflow-y-auto">
                <div className="mx-6 my-4">
                    {loading && <Skeleton />}
                    {currentTender === "gem" && <GemTendersCard data={data} />}
                    {currentTender === "central" && <CentralTendersCard data={data}/>}
                    {currentTender === "rajasthan" && <RajasthanTendersCard data={data}/>}
                    {!loading && <Pagination />}
                </div>
            </main>
        </div>
    )
}
