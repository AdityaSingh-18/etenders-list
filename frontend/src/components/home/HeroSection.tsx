import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCategoryOptions, type FilterOption } from "../../services/filterOptionsApi";
import { defaultTenderFilters, useTenderStore } from "../../store/useTenderStore";
import { SearchBar } from "../common/SearchBar";
import HeroImage from "../../assets/home/HeroImage.webp";

export const HeroSection = () => {
    const navigate = useNavigate();

    const [topCategories, setTopCategories] = useState<FilterOption[]>([]);
    const [loadingCategory, setLoadingCategory] = useState<boolean>(false);

    const fetchTenders = useTenderStore((state) => state.fetchTenders);

    const setSearchQuery = useTenderStore((state) => state.setSearchQuery);
    const clearFilters = useTenderStore((state) => state.clearFilters);

    useEffect(() => {
        setLoadingCategory(true);
        const fetchCategories = async () => {
            try {
                const data = await getCategoryOptions();
                setTopCategories(data);
            } 
            catch (error) {
                console.error("Failed to fetch categories", error);
            }
            finally{
                setLoadingCategory(false);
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
        <section className="h-screen w-full bg-gradient-to-b from-indigo-50 via-white to-indigo-50 -mt-20 px-4">
            <div className="h-full max-w-6xl mx-auto flex items-center justify-between gap-12">
                <div className="w-full max-w-2xl mx-auto flex flex-col justify-center text-center">
                    <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-tight">
                        Discover the {" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            Latest Tenders
                        </span>{" "}
                        Across India
                    </h1>

                    <p className="text-slate-600 text-sm sm:text-base md:text-lg mt-2 mb-4">
                        Search, filter, and track government and private tenders
                        in one place.
                    </p>

                    <div className="w-full max-w-2xl mx-auto flex flex-col gap-3 mt-2">
                        <SearchBar /> 
                    </div>

                    <div className="max-w-lg mx-auto flex flex-wrap justify-center justify-center gap-3 mt-4 text-[13px]">
                        {loadingCategory 
                            ?
                            <>                                
                                <div className="w-32 h-6 bg-slate-300 rounded-full border border-slate-300 hover:bg-blue-50 
                                    cursor-pointer transition" /> 
                                <div className="w-32 h-6 bg-slate-300 rounded-full border border-slate-300 hover:bg-blue-50 
                                    cursor-pointer transition" /> 
                                <div className="w-32 h-6 bg-slate-300 rounded-full border border-slate-300 hover:bg-blue-50 
                                    cursor-pointer transition" /> 
                                <div className="w-32 h-6 bg-slate-300 rounded-full border border-slate-300 hover:bg-blue-50 
                                    cursor-pointer transition" /> 
                                <div className="w-32 h-6 bg-slate-300 rounded-full border border-slate-300 hover:bg-blue-50 
                                    cursor-pointer transition" />
                            </> 
                            :
                            <>  
                                {topCategories.slice(0, 5).map(
                                    (category) => (
                                        <button
                                            key={category.name}
                                            type="button"
                                            onClick={() => onClick(category.name)}
                                            className="px-3 py-1.5 bg-white rounded-2xl border border-slate-300 capitalize font-medium shadow-md
                                            text-slate-600 hover:bg-blue-100 hover:border-blue-300 hover:shadow-md hover:shadow-blue-200 hover:text-blue-500 cursor-pointer transition"
                                        >
                                            {category.name}
                                        </button>
                                    ))
                                }
                            </>
                        }
                    </div>
                </div>

                <div className="hidden lg:flex justify-end">
                    <div className="flex justify-center items-center min-w-md max-w-lg min-h-[300px] rounded-3xl p-3 bg-white 
                        shadow-xl shadow-slate-300">
                        <img
                            src={HeroImage}
                            alt="Tender Image"
                            loading="eager"
                            fetchPriority="high"
                            className="h-auto rounded-2xl object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};
