import { ChevronDown } from "lucide-react";

export const Home = () => {

    return (
        <>
            <div className="flex min-h-screen overflow-hidden bg-slate-100">
                <aside className="w-2xs h-screen shrink-0 border-r-2 border-slate-200 bg-white p-6">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-slate-900">
                            E-Tenders Hub
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Government tender tracking
                        </p>
                    </div>
                    <nav className="space-y-2">
                        <button className="flex w-full items-center gap-3 rounded-xl bg-blue-500 px-4 py-3 text-left text-sm font-semibold text-white cursor-pointer shadow-md shadow-slate-400">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/20">
                                G
                            </span>
                            GeM Tenders
                        </button>
                    </nav>
                </aside>
                <main className="h-screen flex-1 overflow-y-auto px-6 py-4">
                    <h1 className="px-2 text-2xl font-semibold tracking-wide text-blue-500">
                        Goverment-e-Marketplace
                    </h1>
                    <div className="px-2 flex justify-between items-center">
                        <h2 className="mt-6 text-lg font-bold text-slate-700">
                            Latest Tenders
                        </h2>
                        <div className="relative">
                            <li className="flex items-center py-2 px-5 text-slate-700 font-semibold cursor-pointer rounded-lg hover:bg-gray-100">
                                Latest <ChevronDown />
                            </li>
                            <ul className="absolute top-full left-0 bg-white w-30 p-2 text-slate-600 border-gray-200 shadow-lg border rounded-xl">
                                <li className="px-3 py-2 font-semibold text-sm hover:bg-gray-100 rounded-lg cursor-pointer">
                                    Latest
                                </li>
                                <li className="px-3 py-2 font-semibold text-sm hover:bg-gray-100 rounded-lg cursor-pointer">
                                    All
                                </li>
                            </ul>
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}
