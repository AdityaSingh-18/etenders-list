import { useNavigate } from "react-router-dom";

export const NavBar = () => {

    const navigate = useNavigate();
    const navItems = [
        { name: "Home", path: "/" },
        { name: "Tenders", path: "/tenders" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
    ];

    return (
        <nav aria-label="Main navigation" className="font-[Poppins] transition-all duration-100">
            <ul className="hidden text-lg tracking-wide lg:flex justify-center items-center gap-8 
                font-semibold uppercase">
                {navItems.map((item, i) => {
                    return(
                        <li key={i} onClick={() => navigate(item.path)} className="cursor-pointer 
                            hover:text-transparent hover:bg-gradient-to-r hover:from-blue-600 
                            hover:to-indigo-600 hover:bg-clip-text">
                            {item.name}
                        </li>
                    )
                })}
                <div onClick={() => navigate("/signin")} className="hidden lg:flex pr-6 md:pr-10 lg:pr-12 
                    font-semibold">
                    <button className="px-4 py-1 text-lg text-white cursor-pointer rounded-full 
                        bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-500 active:scale-95 
                        transition-all duration-100">
                        Sign In
                    </button>
                </div>
            </ul>
        </nav>
    )
}
