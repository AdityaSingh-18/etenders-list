import { useEffect } from "react";
import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/list/GemTenders";
import { CentralTendersCard } from "../components/cards/list/CentralTenders";
import { RajasthanTendersCard } from "../components/cards/list/RajasthanTenders";
import { GemSkeleton } from "../components/skeletons/list/GemSkeleton";
import { SimpleSkeleton } from "../components/skeletons/list/SimpleSkeleton";
import { Pagination } from "../components/ui/Pagination";

export const Tenders = () => {
    const {
        currentTender,
        tenders,
        currentPage,
        setCurrentPage,
        loading,
        filterTenders,
        fetchTenders
    } = useTender();

    const { sortBy, orderBy } = filterTenders[currentTender];
    const data = tenders[currentTender] ?? [];

    useEffect(() => {
        fetchTenders(false);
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
                {data.length > 0 && <div className="mx-6 my-4">
                    {loading && <Skeleton />}
                    {currentTender === "gem" && <GemTendersCard data={data} />}
                    {currentTender === "central" && <CentralTendersCard data={data}/>}
                    {currentTender === "rajasthan" && <RajasthanTendersCard data={data}/>}
                    <Pagination />
                </div>}
                {data.length === 0 && 
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-2xl font-semibold text-slate-500">
                            No Tenders Found
                        </div>
                    </div>
                }
            </main>
        </div>
    )
}
