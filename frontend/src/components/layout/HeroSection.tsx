import { SearchBar } from "./SearchBar";

export const HeroSection = () => {
    return (
        <section className="w-full relative top-0 bg-gradient-to-b from-blue-100/90 via-white to-blue-50">
            <div className="min-h-screen flex flex-col justify-center max-w-5xl mx-auto text-center px-3 md:pt-3">
                <h1 className="text-[30px] md:text-5xl font-bold tracking-tight leading-tight">
                    Discover the Latest{" "}
                    <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
                        Tenders
                    </span>{" "}
                    Across India
                </h1>

                <p className="mt-2 text-slate-600 max-w-xl md:max-w-3xl mx-auto text-sm md:text-base">
                    Search, filter, and track government and private tenders in
                    one place.
                </p>

                <SearchBar />

                <div className="flex flex-wrap justify-center gap-3 mt-6 text-sm">
                    {["Construction", "IT", "Electrical", "Healthcare"].map((tag) => (
                        <button
                            key={tag}
                            className="px-3 py-1.5 rounded-full border border-slate-300 text-slate-600 
                                hover:bg-slate-100 transition"
                        >
                            {tag}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};
