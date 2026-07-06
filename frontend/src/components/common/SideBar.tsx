import { useNavigate } from "react-router-dom";
import { useUiStore } from "../../store/useUIStore";
import { Home, Info, ListChecks, Mail, X } from "lucide-react";

const navItems = [
    { name: "Home", path: "/", icon: Home },
    { name: "Tenders", path: "/tenders", icon: ListChecks },
    { name: "About Us", path: "/about", icon: Info },
    { name: "Contact Us", path: "/contact", icon: Mail },
];

export const SideBar = () => {
    const sidebarOpen = useUiStore((state) => state.sidebarOpen);
    const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);
    
    const navigate = useNavigate();
    const handleNavigate = (path: string) => {
        navigate(path);
        setSidebarOpen(false);
    };

    return (
        <aside className={`fixed left-0 top-0 z-50 h-screen w-72 overflow-y-auto border-l border-slate-200 
            bg-white px-3 py-4 shadow-2xl shadow-slate-900/10 transition-transform duration-300 ease-in-out 
            md:w-80 md:px-5 lg:hidden ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
            <div className="flex items-center justify-between pl-2">
                <button
                    type="button"
                    onClick={() => handleNavigate("/")}
                    className="cursor-pointer px-1 text-3xl font-bold tracking-tight"
                >
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                        TendersHub
                    </span>
                </button>

                <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setSidebarOpen(false)}
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full text-slate-500 
                        transition-colors duration-200 hover:bg-slate-100 hover:text-blue-700"
                >
                    <X className="size-5" />
                </button>
            </div>

            <div className="my-4 border border-blue-100/80" />

            <nav aria-label="Main navigation" className="px-2">
                <ul className="flex flex-col gap-2 font-semibold text-slate-600">
                    {navItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <li key={item.path}>
                                <button
                                    type="button"
                                    onClick={() => handleNavigate(item.path)}
                                    className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 
                                        text-left transition-all duration-200 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Icon className="size-5 text-slate-400 transition-colors duration-200 
                                        group-hover:text-blue-600" 
                                    />

                                    <span>
                                        {item.name}
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="mt-6 px-2">
                <button
                    type="button"
                    onClick={() => handleNavigate("/signin")}
                    className="w-full cursor-pointer rounded-full 
                        bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white 
                        shadow-md shadow-blue-100 transition-all duration-200 hover:from-blue-700 
                        hover:to-indigo-700 active:scale-95"
                >
                    Sign In
                </button>
            </div>
        </aside>
    );
};
