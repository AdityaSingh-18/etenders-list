import { Menu } from "lucide-react";
import { NavBar } from "./NavBar";

export const Header = ({sidebarOpen: sidebarOpen, setSidebarOpen: setSidebarOpen}) => {

    return (
        <header className="w-full relative top-0 h-[12vh] sticky font-serif tracking-tight z-40 bg-white/95
            backdrop-blur-md shadow-md shadow-slate-100">
            <div className="flex justify-between items-center gap-4 py-4">
                <div className="flex items-center text-3xl font-bold font-serif tracking-tight px-6 
                    md:px-10 lg:px-20">
                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text 
                        text-transparent">
                        Name
                    </span>
                </div>
                
                <NavBar />

                <button aria-label="Open menu" aria-expanded={sidebarOpen} onClick={() => setSidebarOpen(true)} 
                    className="lg:hidden cursor-pointer px-4 md:px-6">
                    <Menu size={28} className="text-slate-600 hover:text-blue-700 cursor-pointer"/>  
                </button>
            </div>
        </header>
    )
}
