import { defaultTenderFilters, useTenderStore } from "../../store/useTenderStore";
import { Search } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

export const SearchBar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isHomePage = location.pathname === "/";

    const homeSearch = useTenderStore((state) => state.homeSearch);
    const tenderSearch = useTenderStore((state) => state.tenderSearch);

    const setHomeSearch = useTenderStore((state) => state.setHomeSearch);
    const setTenderSearch = useTenderStore((state) => state.setTenderSearch);

    const setSearchQuery = useTenderStore((state) => state.setSearchQuery);
    const fetchTenders = useTenderStore((state) => state.fetchTenders);
    const clearFilters = useTenderStore((state) => state.clearFilters);

    const search = isHomePage ? homeSearch : tenderSearch;

    const setSearch = isHomePage ? setHomeSearch : setTenderSearch;

    const handleSearch = async () => {
        const query = search.trim();
        if (!query)     return;

        clearFilters();
        setTenderSearch(query);
        setSearchQuery(query);

        await fetchTenders({
            page: 1,
            searchQuery: query,
            tenderFilters: defaultTenderFilters,
        });

        setHomeSearch("");
        navigate("/tenders");
    };

    const handleKeyDown = async (
        e: React.KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === "Enter") {
            await handleSearch();
        }
    };

    return (
        <>
            <div className="flex bg-white items-center border border-slate-200 rounded-4xl shadow-lg 
                px-2 py-1"
            >
                <div className="relative flex-1">
                    <input
                        id="tender-search"
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Search Tender ID, department, category..."
                        className="w-full pl-10 py-2 md:text-lg rounded-xl outline-none 
                            text-slate-700 placeholder-slate-400"
                    />

                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400">
                        <Search size={20} />
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleSearch}
                    className="hidden sm:flex gap-1 items-center ml-2 px-4 py-2 rounded-4xl text-white 
                        font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 
                        transition-all duration-100 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                    Search
                    <Search size={20} />
                </button>
            </div>

            <button
                type="button"
                onClick={handleSearch}
                className="w-full sm:hidden flex gap-1 justify-center items-center px-6 py-2.5 rounded-3xl 
                    text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 
                    transition-all duration-100 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
            >
                Search
                <Search size={20} />
            </button>
        </>
    );
};
