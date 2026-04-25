export const Home = () => {
    return (
        <>
            <div className="min-h-screen flex bg-slate-100">
                <aside className="min-h-screen w-2xs border-r border-slate-200 bg-white px-5 py-6">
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
                <div>

                </div>
            </div>
        </>
    )
}
