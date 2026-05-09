import { SearchBar } from "../common/SearchBar";
import HeroImage from "../../assets/home/HeroImage.jpg";

export const HeroSection = () => {
    return (
        <section className="h-screen w-full bg-indigo-50 -mt-20 px-4">
            <div className="h-full max-w-7xl mx-auto flex items-center justify-between gap-4">
                <div className="w-full flex flex-col justify-center text-center">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                        Discover the Latest{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            Tenders
                        </span>{" "}
                        Across India
                    </h1>

                    <p className="text-slate-600 text-sm sm:text-base md:text-lg mt-4 md:mx-0">
                        Search, filter, and track government and private tenders
                        in one place.
                    </p>

                    <div className="w-full max-w-xl mx-auto flex flex-col gap-3 py-3">
                        <SearchBar /> 
                    </div>

                    <div className="flex flex-wrap justify-center justify-center gap-3 mt-4 text-sm">
                        {["Construction", "IT", "Electrical", "Healthcare"].map(
                            (category) => (
                                <button
                                    key={category}
                                    type="button"
                                    className="px-4 py-2 bg-white rounded-full border border-slate-300 
                                    text-slate-600 hover:bg-blue-50 hover:text-blue-500 cursor-pointer transition"
                                >
                                    {category}
                                </button>
                            )
                        )}
                    </div>
                </div>

                <div className="hidden lg:flex justify-end">
                    <div className="max-w-3xl rounded-3xl p-3 bg-white shadow-xl shadow-slate-300">
                        <img
                            src={HeroImage}
                            alt="Tender Image"
                            loading="eager"
                            fetchPriority="high"
                            className="w-full h-auto rounded-2xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};