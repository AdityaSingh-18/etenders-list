import { useNavigate } from "react-router-dom";
import CTABackground from "../../assets/home/CTABackground.webp"

export const CTASection = () => {
    
    const navigate = useNavigate();

    return (
        <section className="relative min-h-screen overflow-hidden shadow-inner-3xl shadow-slate-900">
            <img 
                src={CTABackground} 
                alt="" 
                aria-hidden="true"
                loading="lazy" 
                className="absolute inset-0 w-full h-full object-cover" 
            />
            <div className="absolute h-10 w-full inset-0 z-30 bg-gradient-to-b from-white to-transparent" />
            <div className="absolute h-10 w-full bottom-0 z-30 bg-gradient-to-t from-white to-transparent" />
            <div className="relative z-20 w-full min-h-screen px-4 md:px-12 lg:px-20 py-16 flex 
                items-center justify-center bg-transparent">
                <div className="w-full lg:w-[80%] min-h-[60vh] flex px-4 md:px-6 items-center justify-center 
                    flex-col gap-2 rounded-3xl border border-gray-100/30 bg-black/60 backdrop-blur-xs text-white"
                >
                    <h2 className="max-w-3xl text-3xl md:text-5xl text-center font-bold">
                        Start Finding Tenders Today
                    </h2>

                    <p className="max-w-2xl md:text-xl text-center text-white">
                        Join thousands of users discovering opportunities every day.
                    </p>

                    <button 
                        type="button" 
                        onClick={() => navigate("/signup")} 
                        className="mt-8 px-8 text-lg font-semibold py-3 bg-white text-indigo-700 
                        hover:bg-indigo-700 hover:text-white active:scale-95 cursor-pointer rounded-xl 
                        transition duration-200"
                    >
                        Get Started
                    </button>
                </div>
            </div>
        </section>
    );
};
