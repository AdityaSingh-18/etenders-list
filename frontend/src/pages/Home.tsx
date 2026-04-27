import { useEffect } from "react";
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
        currentPage,
        setCurrentPage,
        setTotalPages,
        setTotalCount,
        loading,
        setLoading,
        filterTenders
    } = useTender();

    const { sortBy, orderBy } = filterTenders[currentTender];

    const fetchTenders = async () => {
        try {
            setLoading(true);

            const res = await axios.get(
                `${BACKEND_URL}/api/${currentTender}-tenders`,
                {
                    params: { 
                        currentPage,
                        sortBy,
                        orderBy
                    }
                }
            );
            
            const limit = 10;
            
            setTenders(prev => ({
                ...prev,
                [currentTender]: res.data.data
            }));

            setTotalPages(prev => ({
                ...prev,
                [currentTender]: Math.ceil(res.data.totalCount / limit)
            }));

            setTotalCount(prev => ({
                ...prev,
                [currentTender] : res.data.totalCount
            }));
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
                    {loading ? (
                        <Skeleton />
                    ) : (
                        <>
                            {currentTender === "gem" && <GemTendersCard data={data}/>}
                            {currentTender === "central" && <CentralTendersCard data={data}/>}
                            {currentTender === "rajasthan" && <RajasthanTendersCard data={data}/>}
                            <Pagination />
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
