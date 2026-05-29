import { useNavigate } from "react-router-dom";

const navItems = [
    { name: "Home", path: "/" },
    { name: "Tenders", path: "/tenders" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
];

export const NavBar = () => {
    const navigate = useNavigate();

    return (
        <nav aria-label="Main navigation" className="transition-all duration-100">
            <ul className="hidden text-gray-800 tracking-wide lg:flex justify-center items-center gap-6 
                font-semibold uppercase">
                {navItems.map((item) => {
                    return(
                        <li key={item.name}> 
                            <button
                                type="button"
                                onClick={() => navigate(item.path)}
                                className={`${item.path === window.location.pathname 
                                    ? 'text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text' 
                                    : ''} p-1 cursor-pointer text-lg hover:bg-gradient-to-r hover:from-blue-600 
                                    hover:to-indigo-600 hover:bg-clip-text hover:text-transparent`}
                            >
                                {item.name}
                            </button>
                        </li>
                    )
                })}
                <li onClick={() => navigate("/signin")} className="hidden lg:flex pr-6 md:pr-10 lg:pr-12 
                    font-semibold">
                    <button className="px-4 py-1.5 text-white cursor-pointer rounded-full 
                        bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 active:scale-95 
                        transition-all duration-100">
                        Sign In
                    </button>
                </li>
            </ul>
        </nav>
    )
}
