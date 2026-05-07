import { Search } from "lucide-react"

export const SearchBar = () => {
    return (
        <div className="w-full sm:w-md md:w-xl lg:w-lg mx-auto flex flex-col gap-3 py-3">
            <div className="flex items-center border border-slate-200 rounded-4xl shadow-lg px-4 py-2">
                <div className="relative flex-1">
                    <input type="text" placeholder="Search Tender ID, organization, category..."
                        className="w-full pl-10 py-1 md:py-2 md:text-lg rounded-xl outline-none 
                            md:font-semibold text-slate-700 placeholder-slate-400"
                    />
                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400">
                        <Search size={20} />
                    </span>
                </div>

                <button
                    className="hidden sm:block ml-2 px-6 py-2.5 rounded-3xl text-white font-semibold 
                        bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 transition-all 
                        duration-100 shadow hover:shadow-md active:scale-95 cursor-pointer"
                >
                    Search
                </button>
            </div>

            <button
                className="sm:hidden w-full px-6 py-2.5 rounded-3xl text-white font-semibold 
                    bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 transition-all 
                    duration-100 shadow hover:shadow-md active:scale-95 cursor-pointer"
            >
                Search
            </button>
        </div>
    )
}
