import { useNavigate } from "react-router-dom";

type NavItems = {
    name: string,
    path: string,
}

type Category = {
    name: string;
}

export const Footer = () => {

    const navigate = useNavigate();
    const navItems: NavItems[] = [
        { name: "Home", path: "/" },
        { name: "Tenders", path: "/tenders" },
        { name: "About Us", path: "/about" },
        { name: "Contact Us", path: "/contact" },
    ];

    const categoryList: Category[] = [
        { name: "Contruction" },
        { name: "IT" },
        { name: "Electrical" },
        { name: "Healthcare" },
    ]

    return (
        <footer className="py-4 md:py-6 px-4 md:px-8 mx-2 mt-16 rounded-t-[50px] md:rounded-t-[70px] bg-[rgb(7,40,60)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9 gap-8 px-4 md:px-6 lg:px-10 py-8">
                
                <div className="lg:col-span-3 mb-2">
                    <div className="text-4xl font-serif font-bold tracking-tight mb-4">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text 
                            text-transparent">
                            Name
                        </span>
                    </div>
                    <p className="font-[ui-system] text-[17px] leading-relaxed text-slate-300">
                        Discover and explore the latest government and private tenders across India.
                        Built to simplify tender search and tracking.
                    </p>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-slate-100 font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Quick Links
                        </span>
                    </h3>

                    <ul className="space-y-3 text-slate-300 tracking-wide">
                        {navItems.map((items, i) =>
                            <li key={i} className="flex">
                                <a onClick={() => navigate(items.path)} className="cursor-pointer hover:underline
                                    hover:text-blue-500 hover:translate-x-1 transition-transform duration-300">
                                    {items.name}
                                </a>
                            </li>
                        )}
                    </ul>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-slate-100 font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Categories
                        </span>
                    </h3>

                    <ul className="space-y-3 text-slate-300 tracking-wide">
                        {categoryList.map((v, i) => 
                            <li key={i} className="flex">
                                <a className="cursor-pointer hover:text-blue-500 hover:translate-x-1 
                                    transition-transform duration-300 hover:underline">
                                    {v.name}
                                </a> 
                            </li>
                        )}
                    </ul>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-slate-100 font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Contact Us
                        </span>
                    </h3>
                    <ul className="space-y-3 text-slate-300 tracking-wide">
                        <li>
                            Email:{" "} 
                            <span className="cursor-pointer hover:text-blue-500 hover:underline">
                                abc123@gmail.com
                            </span>
                        </li>
                        <li>
                            Phone: 1234567890
                        </li>
                        <li>
                            Address
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t-2 border-slate-700 m-6 md:mt-10" />

            <div className="flex flex-col sm:flex-row justify-between font-serif items-center text-sm 
                text-slate-400 gap-4 px-4 md:px-8 lg:px-12">
                <p>
                    © {new Date().getFullYear()} Name. All rights reserved.
                </p>

                <div className="flex gap-4">
                    <a href="#" className="hover:text-blue-500 transition">
                        Placeholder
                    </a>
                    <a href="#" className="hover:text-blue-500 transition">
                        Placeholder
                    </a>
                </div>
            </div>
        </footer>
    );
};