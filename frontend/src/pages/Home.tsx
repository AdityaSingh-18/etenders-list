import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/GemTendersCard";
import { CentralTendersCard } from "../components/cards/CentralTendersCard";
import { RajasthanTendersCard } from "../components/cards/RajasthanTendersCard";
import { GemSkeleton } from "../components/skeletons/GemSkeleton";
import { SimpleSkeleton } from "../components/skeletons/SimpleSkeleton";
import { useEffect, useState } from "react";
import { Pagination } from "../components/ui/Pagination";

const PAGE_SIZE = 10;

export const Home = () => {
    const { currentTender, tenders, loading } = useTender();
    const [page, setPage] = useState(1);

    useEffect(() => {
        setPage(1);
    }, [currentTender]);

    const data = tenders[currentTender] ?? [];

    const totalPages = Math.ceil(data.length / PAGE_SIZE);

    const paginatedData = data.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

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
                    {loading ? (
                        <Skeleton />
                    ) : (
                        <>
                            {currentTender === "gem" && <GemTendersCard data={paginatedData}/>}
                            {currentTender === "central" && <CentralTendersCard data={paginatedData}/>}
                            {currentTender === "rajasthan" && <RajasthanTendersCard data={paginatedData}/>}
                            <Pagination
                                currentPage={page}
                                totalPages={totalPages}
                                onPageChange={setPage}
                            />
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
