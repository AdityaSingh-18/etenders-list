import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategoryOptions, type FilterOption } from "../../services/filterOptionsApi";
import { defaultTenderFilters, useTenderStore } from "../../store/useTenderStore";

type NavItems = {
    name: string,
    path: string,
}

const navItems: NavItems[] = [
    { name: "Home", path: "/" },
    { name: "Tenders", path: "/tenders" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
];

export const Footer = () => {
    const navigate = useNavigate();

    const fetchTenders = useTenderStore((state) => state.fetchTenders);
    const setSearchQuery = useTenderStore((state) => state.setSearchQuery);
    const clearFilters = useTenderStore((state) => state.clearFilters);

    const [topCategories, setTopCategories] = useState<FilterOption[]>([]);
    
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategoryOptions();
                setTopCategories(data);
            } 
            catch (error) {
                console.error("Failed to fetch categories", error);
            }
        };

        fetchCategories();
    }, []);

    const onClick = async (category: string) => {
        clearFilters();
        setSearchQuery(category);

        await fetchTenders({
            page: 1,
            searchQuery: category,
            tenderFilters: defaultTenderFilters,
        });

        navigate("/tenders");
    };
    
    return (
        <footer className="py-4 md:py-6 px-4 md:px-8 md:mx-2 mt-8 rounded-t-[50px] md:rounded-t-[70px] bg-[rgb(7,40,60)]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9 gap-8 px-4 md:px-6 lg:px-10 py-8">
                <div className="lg:col-span-3 mb-2">
                    <div className="text-4xl font-serif font-bold tracking-tight mb-4">
                        <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text 
                            text-transparent">
                            Name
                        </span>
                    </div>
                    <p className="leading-relaxed text-slate-200">
                        Discover and explore the latest government and private tenders across India.
                        Built to simplify tender search and tracking.
                    </p>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-white font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Quick Links
                        </span>
                    </h3>

                    <ul className="space-y-3 text-slate-200 tracking-wide">
                        {navItems.map((items) =>
                            <li key={items.name} className="flex">
                                <button
                                    type="button"
                                    onClick={() => navigate(items.path)}
                                    className="cursor-pointer text-left hover:translate-x-1 hover:text-blue-500 hover:underline 
                                        transition-transform duration-300"
                                >
                                    {items.name}
                                </button>
                            </li>
                        )}
                    </ul>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-white font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Categories
                        </span>
                    </h3>

                    <ul className="space-y-3 text-slate-200 tracking-wide lowercase">
                        {topCategories.slice(0, 5).map((v) => 
                            <li key={v.name} className="flex">
                                <button
                                    type="button"
                                    onClick={() => onClick(v.name)}
                                    className="cursor-pointer text-left hover:translate-x-1 hover:text-blue-500 hover:underline 
                                        transition-transform duration-300 capitalize"
                                >
                                    {v.name}
                                </button> 
                            </li>
                        )}
                    </ul>
                </div>

                <div className="lg:col-span-2">
                    <h3 className="text-xl font-serif text-white font-semibold mb-6">
                        <span className="border-b-3 pr-10 py-1.5 border-b-orange-600">
                            Contact Us
                        </span>
                    </h3>
                    <ul className="space-y-3 text-slate-200 tracking-wide">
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
                text-slate-300 gap-4 px-4 md:px-8 lg:px-12">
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
