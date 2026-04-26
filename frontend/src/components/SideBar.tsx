import axios from "axios";
import { useEffect } from "react";
import { useTender } from "../context/tenderContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const SideBar = () => {
    const { 
        currentTender, setCurrentTender, setGemTenders, 
        setEtendersTenders, setEprocTenders 
    } = useTender();

    const fetchGemTenders = async () => {
        try {
            setCurrentTender("gem");
            const res = await axios.get(`${BACKEND_URL}/api/gem-tenders`);
            setGemTenders(res.data);
        } 
        catch (err) {
            setGemTenders([]);
        }
    };

    const fetchEtendersTenders = async () => {
        try {
            setCurrentTender("etenders");
            const res = await axios.get(`${BACKEND_URL}/api/etenders-tenders`);
            setEtendersTenders(res.data);
        } 
        catch (err) {
            setEtendersTenders([]);
        }
    };

    const fetchEprocTenders = async () => {
        try {
            setCurrentTender("eproc");
            const res = await axios.get(`${BACKEND_URL}/api/eproc-tenders`);
            setEprocTenders(res.data);
        } 
        catch (err) {
            setEprocTenders([]);
        }
    };

    useEffect(() => {
        fetchEprocTenders();
        fetchEtendersTenders();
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
                <button onClick={fetchEtendersTenders} className={`${currentTender === "etenders" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        E
                    </span>
                    Central Tenders
                </button>
                <button onClick={fetchEprocTenders} className={`${currentTender === "eproc" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        E
                    </span>
                    Rajasthan Tenders
                </button>
            </nav>
        </aside>
    )
}