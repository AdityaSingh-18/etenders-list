import { X } from "lucide-react"
import { useNavigate } from "react-router-dom";
import { useTender } from "../../context/tenderContext";

export const SideBar2 = () => {

    const { sidebarOpen, setSidebarOpen } = useTender();
    
    const navigate = useNavigate();
    const navItems = [
        { name: "Home", path: "/" },
        { name: "Tenders", path: "/tenders" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
    ];

    return (
        <aside className={`lg:hidden fixed top-0 right-0 z-200 w-72 md:w-80 h-screen font-serif bg-white px-2 
            md:px-4 py-3 border-l-2 border-slate-200 transition-transform ease-in-out duration-300 
            ${sidebarOpen ? "translate-x-0" : "translate-x-full"}`}
        >
            <div className="flex justify-between items-center px-2">
                <div className="text-3xl font-bold px-2 tracking-tight text-blue-600">
                    Name
                </div>
                <button aria-label="Close menu" onClick={() => setSidebarOpen(false)}
                    className="text-slate-500 hover:text-blue-700 cursor-pointer"
                >
                    <X size={28} />
                </button>
            </div>

            <div className="border-2 border-blue-100 my-4 mx-2" />

            <nav aria-label="Main navigation" className="px-2 my-4 transition-all duration-100">
                <ul className="flex flex-col justify-center gap-2 font-bold text-slate-600">
                    {navItems.map((item, i) => {
                        return(
                            <li key={i} onClick={() => navigate(item.path)} className="px-3 py-2 hover:bg-slate-100 
                                cursor-pointer hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 
                                hover:to-indigo-600 hover:bg-clip-text">
                                {item.name}
                            </li>
                        )
                    })}
                </ul>
            </nav>

            <div  onClick={() => navigate("/signin")} className="flex p-2 font-semibold">
                <button className="w-full py-3 text-white cursor-pointer rounded-full bg-gradient-to-r 
                    from-blue-600 to-indigo-600 hover:to-indigo-500 shadow shadow-blue-100 
                    hover:shadow-md active:scale-95 transition-all duration-100">
                    Sign In
                </button>
            </div>
        </aside>
    )
}
