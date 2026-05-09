import { WhyUsCard } from "../common/WhyUsCard";
import { SimpleSkeleton } from "../skeletons/TendersSkeleton";

export const WhyUsSection = () => {
    return (
        <section className="min-h-screen px-4 py-8 md:py-12 bg-gradient-to-b from-white via-indigo-100/80 
            to-white">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-16 px-2">
                    Why Choose{" "}
                    <span className="text-5xl sm:text-6xl text-transparent bg-gradient-to-r from-blue-600 
                        to-indigo-600 bg-clip-text">
                        Name
                    </span>
                </h2>

                <WhyUsCard />
            </div>
            <SimpleSkeleton />
        </section>
    );
};
