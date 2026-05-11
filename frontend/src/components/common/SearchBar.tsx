import { Search } from "lucide-react"

export const SearchBar = () => {
    return (
        <>
            <div className="flex bg-white items-center border border-slate-200 rounded-4xl shadow-lg px-2 py-1">
                <div className="relative flex-1">
                    <input 
                        id="tender-search" 
                        type="search" 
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
                    className="hidden sm:flex gap-1 items-center ml-2 px-4 py-2 rounded-4xl text-white 
                    font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 transition-all 
                    duration-100 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
                >
                    Search
                    <Search size={20} />
                </button>
            </div>

            <button 
                type="button" 
                className="w-full sm:hidden flex gap-1 justify-center items-center px-6 py-2.5 rounded-3xl 
                text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 
                transition-all duration-100 shadow-md hover:shadow-lg active:scale-95 cursor-pointer"
            >
                Search
                <Search size={20} />
            </button>
        </>
    )
}