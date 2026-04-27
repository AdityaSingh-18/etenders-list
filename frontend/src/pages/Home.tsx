import { useEffect, useState } from "react";
import { useTender } from "../context/tenderContext";
import { SideBar } from "../components/layout/SideBar";
import { GemTendersCard } from "../components/cards/GemTendersCard";
import { CentralTendersCard } from "../components/cards/CentralTendersCard";
import { RajasthanTendersCard } from "../components/cards/RajasthanTendersCard";
import { GemSkeleton } from "../components/skeletons/GemSkeleton";
import { SimpleSkeleton } from "../components/skeletons/SimpleSkeleton";
import { Pagination } from "../components/ui/Pagination";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const Home = () => {
    const {
        currentTender,
        tenders,
        setTenders,
        loading,
        setLoading,
        filterTenders
    } = useTender();

    const { sortBy, orderBy } = filterTenders[currentTender];
    
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const fetchTenders = async () => {
        try {
            setLoading(true);

            const res = await axios.get(
                `${BACKEND_URL}/api/${currentTender}-tenders`,
                {
                    params: { 
                        page,
                        sortBy,
                        orderBy
                    }
                }
            );

            setTenders(prev => ({
                ...prev,
                [currentTender]: res.data.data
            }));

            const limit = 10;
            setTotalPages(Math.ceil(res.data.totalCount / limit));
        }
        catch (err) {
            setTenders(prev => ({
                ...prev,
                [currentTender] : []
            }))
        } 
        finally {
            setLoading(false);
        }
    };

    const data = tenders[currentTender] ?? [];

    useEffect(() => {
        fetchTenders();
    }, [currentTender, page, sortBy, orderBy]);

     useEffect(() => {
        setPage(1);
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
                    {loading ? (
                        <Skeleton />
                    ) : (
                        <>
                            {currentTender === "gem" && <GemTendersCard data={data}/>}
                            {currentTender === "central" && <CentralTendersCard data={data}/>}
                            {currentTender === "rajasthan" && <RajasthanTendersCard data={data}/>}
                            <Pagination
                                currentPage={page}
                                totalPages={totalPages}
                                setCurrentPage={setPage}
                            />
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
