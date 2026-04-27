import axios from "axios";
import { useEffect } from "react";
import { useTender, type Tenders } from "../../context/tenderContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const SideBar = () => {
    const { currentTender, setCurrentTender, setTenders, setLoading } = useTender();

    const fetchTenders = async (tender: Tenders, url: string) => {
        try {
            setCurrentTender(tender);
            setLoading(true);

            const res = await axios.get(`${BACKEND_URL}${url}`);

            setTenders(prev => ({
                ...prev,
                [tender]: res.data
            }));
        } 
        catch (err) {
            setTenders(prev => ({
                ...prev,
                [tender]: []
            }));
        }
        finally{
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTenders("gem", "/api/gem-tenders");
    }, []);

    return (
        <aside className="w-xs h-screen px-6 py-4 bg-white  shrink-0 border-r-2 border-slate-200">
            <div className="mb-6 mx-2">
                <h1 className="text-2xl font-bold text-slate-700">
                    E-Tenders Hub
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Track government tenders in one place
                </p>
            </div>
            <nav className="space-y-2">
                <button onClick={() => fetchTenders("gem", "/api/gem-tenders")} className={`${currentTender === "gem" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        G
                    </span>
                    GeM Marketplace
                </button>
                <button onClick={() => fetchTenders("central", "/api/central-tenders")} className={`${currentTender === "central" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        C
                    </span>
                    Central Tenders
                </button>
                <button onClick={() => fetchTenders("rajasthan", "/api/rajasthan-tenders")} className={`${currentTender === "rajasthan" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        R
                    </span>
                    Rajasthan Tenders
                </button>
            </nav>
        </aside>
    )
}