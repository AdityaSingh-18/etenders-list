import axios from "axios";
import { useEffect } from "react";
import { useTender } from "../context/tenderContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const SideBar = () => {
    const { currentTender, setCurrentTender, setTenders } = useTender();

    const fetchGemTenders = async () => {
        try {
            setCurrentTender("gem");
            const res = await axios.get(`${BACKEND_URL}/api/gem-tenders`);
            setTenders(prev => ({
                ...prev,
                gem: res.data
            }));
        } 
        catch (err) {
            setTenders(prev => ({
                ...prev,
                gem: []
            }));
        }
    };

    const fetchCentralTenders = async () => {
        try {
            setCurrentTender("central");
            const res = await axios.get(`${BACKEND_URL}/api/central-tenders`);
             setTenders(prev => ({
                ...prev,
                central: res.data
            }));
        } 
        catch (err) {
             setTenders(prev => ({
                ...prev,
                central: []
            }));
        }
    };

    const fetchRajasthanTenders = async () => {
        try {
            setCurrentTender("rajasthan");
            const res = await axios.get(`${BACKEND_URL}/api/rajasthan-tenders`);
             setTenders(prev => ({
                ...prev,
                rajasthan: res.data
            }));
        } 
        catch (err) {
             setTenders(prev => ({
                ...prev,
                rajasthan: []
            }));
        }
    };

    useEffect(() => {
        fetchGemTenders();
    }, []);

    return (
        <aside className="w-xs h-screen shrink-0 border-r-2 border-slate-200 bg-white px-6 py-4">
            <div className="mb-6 mx-2">
                <h1 className="text-2xl font-bold text-slate-700">
                    E-Tenders Hub
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                    Track government tenders in one place
                </p>
            </div>
            <nav className="space-y-2">
                <button onClick={fetchGemTenders} className={`${currentTender === "gem" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        G
                    </span>
                    GeM Marketplace
                </button>
                <button onClick={fetchCentralTenders} className={`${currentTender === "central" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        E
                    </span>
                    Central Tenders
                </button>
                <button onClick={fetchRajasthanTenders} className={`${currentTender === "rajasthan" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        E
                    </span>
                    Rajasthan Tenders
                </button>
            </nav>
        </aside>
    )
}