import axios from "axios";
import { useEffect } from "react";
import { useGem } from "../context/gemContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
console.log(import.meta.env.VITE_BACKEND_URL);

export const SideBar = () => {
    const { setGemTenders } = useGem();

    const fetchGemTenders = async () => {
        try {
            const res = await axios.get(`${BACKEND_URL}/api/gem-tenders`);
            setGemTenders(res.data);
        } catch (err) {
            setGemTenders([]);
            console.error(err);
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
                    Government tender tracking
                </p>
            </div>
            <nav className="space-y-2">
                <button onClick={fetchGemTenders} className="flex w-full items-center gap-3 rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                        G
                    </span>
                    GeM Tenders
                </button>
            </nav>
        </aside>
    )
}