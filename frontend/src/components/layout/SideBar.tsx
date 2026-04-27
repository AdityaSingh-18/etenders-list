import { useTender } from "../../context/tenderContext";

export const SideBar = () => {
    const { currentTender, setCurrentTender } = useTender();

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
                <button onClick={() => setCurrentTender("gem")} className={`${currentTender === "gem" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        G
                    </span>
                    GeM Marketplace
                </button>
                <button onClick={() => setCurrentTender("central")} className={`${currentTender === "central" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        C
                    </span>
                    Central Tenders
                </button>
                <button onClick={() => setCurrentTender("rajasthan")} className={`${currentTender === "rajasthan" ? "bg-blue-700" : ""} flex w-full items-center gap-3 outline-none rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white cursor-pointer shadow-md shadow-slate-400 hover:bg-blue-600`}>
                    <span className="flex items-center justify-center h-8 w-8 rounded-lg bg-white/20">
                        R
                    </span>
                    Rajasthan Tenders
                </button>
            </nav>
        </aside>
    )
}