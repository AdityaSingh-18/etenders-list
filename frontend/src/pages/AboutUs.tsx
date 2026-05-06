import { Footer } from "../components/layout/Footer";
import { Header } from "../components/layout/Header";
import { SideBar } from "../components/layout/SideBar";
import { BlurEffect } from "../components/ui/BlurEffect";

export const AboutUs = () => {

    const cards = [
        {
            title: "Real-Time Updates",
            desc: "Get latest tenders instantly as they are published on official government portals in real time.",
        },
        {
            title: "Smart Search",
            desc: "Search tenders using keywords, categories, and filters to quickly find relevant opportunities.",
        },
        {
            title: "Verified Sources",
            desc: "All tenders are sourced directly from trusted government portals, ensuring accurate, reliable, and up-to-date information.",
        },
        {
            title: "Easy Tracking",
            desc: "Track tenders you are interested in and stay updated on deadlines without checking multiple sources repeatedly.",
        },
    ];

    return (
        <>
            <Header />
            <section className="pt-12 bg-gradient-to-b from-blue-50 to-white">
                <div className="max-w-5xl mx-auto text-center">
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
                        About{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            Name
                        </span>
                    </h1>

                    <p className="mt-4 text-slate-500 md:text-lg">
                        Your one-stop platform to discover and track government
                        tenders across India.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto my-12 space-y-8 text-slate-600 text-[15px] md:text-lg leading-relaxed">
                    <p>
                        We built Name to simplify how businesses and individuals
                        access public procurement opportunities. Instead of
                        navigating multiple government portals, you can find
                        everything in one place.
                    </p>

                    <p>
                        Our platform aggregates tenders in real-time, helping you
                        stay updated with the latest listings, deadlines, and
                        relevant details without the hassle.
                    </p>

                    <p>
                        Whether you're a contractor, supplier, or enterprise, Name
                        helps you discover opportunities faster and make informed
                        decisions.
                    </p>
                </div>

                <div className="max-w-5xl mx-auto my-12 grid md:grid-cols-2 gap-6">
                    {cards.map((item, i) => (
                        <div
                            key={i}
                            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
                        >
                            <h3 className="font-semibold text-lg text-slate-700">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-slate-500 text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
            <SideBar />
            <BlurEffect />
            <Footer />
        </>
    );
};
