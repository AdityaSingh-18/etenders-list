import { ChevronDown } from "lucide-react"

export const MainHeader = () => {
    return (
        <>
            <h1 className="p-4 text-2xl font-semibold tracking-wide text-blue-500">
                Goverment-e-Marketplace
            </h1>
            <div className="flex justify-between items-center">
                <h2 className="mt-4 px-4 text-lg font-bold text-slate-600">
                    Latest Tenders
                </h2>
                <div className="relative">
                    <button className="flex items-center pr-2 text-slate-700 font-semibold cursor-pointer rounded-lg hover:bg-gray-100">
                        Latest <ChevronDown />
                    </button>
                    <ul className="absolute top-full right-0 bg-white w-32 p-2 text-slate-600 border-gray-200 shadow-lg border rounded-xl">
                        <li className="px-3 py-2 font-semibold text-sm hover:bg-gray-100 rounded-lg cursor-pointer">
                            Latest
                        </li>
                        <li className="px-3 py-2 font-semibold text-sm hover:bg-gray-100 rounded-lg cursor-pointer">
                            All
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}
