import { useUiStore } from "../../store/useUIStore";
import { NavBar } from "./NavBar";
import { Menu } from "lucide-react";

export const Header = () => {

    const sidebarOpen = useUiStore((state) => state.sidebarOpen);
    const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);

    return (
        <header className="w-full sticky top-0 z-30 font-serif tracking-tight bg-white/95 backdrop-blur-md 
            shadow-md shadow-slate-100">
            <div className="flex justify-between items-center py-4">
                <div className="flex items-center text-3xl font-bold font-serif tracking-tight px-6 
                    md:px-8 lg:px-16">
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text 
                        text-transparent">
                        Name
                    </span>
                </div>
                
                <NavBar />

                <button aria-label="Open menu" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)} 
                    className="lg:hidden cursor-pointer px-4 md:px-8">
                    <Menu size={28} className="text-slate-600 hover:text-blue-700 cursor-pointer"/>  
                </button>
            </div>
        </header>
    )
}
