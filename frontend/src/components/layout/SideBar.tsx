import { useTender, type Tenders } from "../../context/tenderContext";

type NavItem = {
    id: Tenders;
    label: string;
    abbr: string;
};

const navItems: NavItem[] = [
    { id: "gem",       label: "GeM Marketplace",   abbr: "G" },
    { id: "central",   label: "Central Tenders",   abbr: "C" },
    { id: "rajasthan", label: "Rajasthan Tenders", abbr: "R" },
];

export const SideBar = () => {
    const { currentTender, setCurrentTender } = useTender();

    const handleSelect = (id: Tenders) => {
        setCurrentTender(id);
    };

    return (
        <aside className="w-xs h-screen px-6 py-4 bg-white shrink-0 border-r-2 border-slate-200">
            <div className="mb-6 mx-2">
                <h1 className="text-2xl mb-1 font-bold text-slate-700">
                    E-Tenders Hub
                </h1>
                <p className="text-sm text-slate-500">
                    Track government tenders in one place
                </p>
            </div>
            
            <p className="mb-2 mx-2 font-semibold text-xs text-slate-400 uppercase">
                Portals
            </p>

            <nav className="space-y-2">
                {navItems.map(({id, label, abbr}) => {
                    const isActive = currentTender === id;
                    return(
                        <button key={id} onClick={() => handleSelect(id)}
                            className={`group flex w-full items-center gap-3 rounded-xl px-4 py-3 font-semibold 
                                border border-slate-200 outline-none cursor-pointer transition-all duration-200
                                ${isActive
                                    ? "bg-blue-600 text-white hover:bg-blue-600/90 shadow-md shadow-blue-200"
                                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 shadow-md shadow-slate-200"
                                }
                            `}
                        >
                            <span className={`flex items-center justify-center h-8 w-8 rounded-lg
                                text-sm font-bold shrink-0 transition-colors duration-100
                                ${isActive
                                    ? "bg-white/20 text-white"
                                    : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
                                }`}
                            >
                                {abbr}
                            </span>
                            {label}
                        </button>
                    )}
                )}
            </nav>
        </aside>
    )
}