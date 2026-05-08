import { Footer } from "../components/common/Footer";
import { Header } from "../components/common/Header";
import { SideBar } from "../components/common/SideBar";
import { WhyUsCard } from "../components/common/WhyUsCard";
import { WhatsApp } from "../components/common/WhatsApp";
import { BlurEffect } from "../components/ui/BlurEffect";

export const AboutUs = () => {

    return (
        <>
            <Header />
            <section className="pt-12 bg-gradient-to-b from-indigo-50 to-white px-4">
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

                <WhyUsCard />
            </section>
            <SideBar />
            <Footer />
            <WhatsApp />
            <BlurEffect />
        </>
    );
};
