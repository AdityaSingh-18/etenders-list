import { Footer } from "../components/common/Footer";
import { Header } from "../components/common/Header";
import { SideBar } from "../components/common/SideBar";
import { WhyUsCard } from "../components/common/WhyUsCard";
import { WhatsApp } from "../components/common/WhatsApp";
import { BlurEffect } from "../components/ui/BlurEffect";
import { Clock, SearchCheck, Layers3 } from "lucide-react";

export const AboutUs = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="flex-1 bg-white">
                <section className="px-4 pt-8 md:pt-12 bg-gradient-to-b from-indigo-50 to-white">
                    <div className="mx-auto max-w-5xl text-center">
                        <span className="inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 
                            text-sm font-semibold text-blue-600 shadow-sm">
                            About Our Platform
                        </span>

                        <h1 className="max-w-4xl mx-auto mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                            Making tender discovery simpler for{" "}
                            <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                                bg-clip-text">
                                Indian businesses
                            </span>
                        </h1>

                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500 
                            md:text-lg">
                            TendersHub helps businesses, contractors, suppliers, and enterprises discover government 
                            tender opportunities from one easy-to-use platform.
                        </p>
                    </div>

                    <div className="mx-auto mt-6 grid max-w-5xl gap-5 rounded-3xl border border-slate-200 
                        bg-white p-5 shadow-xl shadow-slate-200 md:grid-cols-3 md:p-6">
                        <div className="group rounded-2xl border border-orange-100 bg-orange-50 p-4 text-center 
                            transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-100">
                            <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-2xl 
                                bg-orange-100 text-orange-600 transition-transform duration-300 group-hover:scale-110">
                                <Layers3 className="size-8" />
                            </div>

                            <h3 className="text-2xl font-bold text-orange-600">
                                One
                            </h3>

                            <p className="mt-1 text-sm font-medium text-slate-600">
                                place to track tenders
                            </p>
                        </div>

                        <div className="group rounded-2xl border border-blue-100 bg-blue-50 p-4 text-center 
                            transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-100">
                            <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-2xl 
                                bg-blue-100 text-blue-600 transition-transform duration-300 group-hover:scale-110">
                                <SearchCheck className="size-8" />
                            </div>

                            <h3 className="text-2xl font-bold text-blue-600">
                                Faster
                            </h3>

                            <p className="mt-1 text-sm font-medium text-slate-600">
                                discovery and filtering
                            </p>
                        </div>

                        <div className="group rounded-2xl border border-green-100 bg-green-50 p-4 text-center 
                            transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-green-100">
                            <div className="mx-auto mb-2 flex size-14 items-center justify-center rounded-2xl 
                                bg-green-100 text-green-600 transition-transform duration-300 group-hover:scale-110">
                                <Clock className="size-8" />
                            </div>

                            <h3 className="text-2xl font-bold text-green-600">
                                Updated
                            </h3>

                            <p className="mt-1 text-sm font-medium text-slate-600">
                                tender information
                            </p>
                        </div>
                    </div>
                </section>

                <section className="px-8 py-12 md:py-24">
                    <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
                        <div>
                            <p className="font-bold uppercase tracking-wide text-blue-600">
                                What we do
                            </p>

                            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-4xl">
                                We bring tender opportunities closer to you.
                            </h2>

                            <p className="mt-4 text-base leading-relaxed text-slate-500">
                                Public procurement data is often spread across multiple portals. Our goal is 
                                to make that process easier by bringing important tender details into a cleaner 
                                and more accessible experience.
                            </p>
                        </div>

                        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 text-[15px] 
                            leading-relaxed text-slate-600 shadow-md shadow-slate-200/70 md:p-8 md:text-base">
                            <p>
                                We built TendersHub to simplify how businesses and individuals access public procurement 
                                opportunities. Instead of navigating multiple government portals, users can explore 
                                tender information from one organized platform.
                            </p>

                            <p>
                                Our platform helps you stay updated with the latest listings, deadlines, categories, 
                                and relevant details so you can spend less time searching and more time evaluating the 
                                right opportunities.
                            </p>

                            <p>
                                Whether you are a contractor, supplier, startup, or enterprise, TendersHub is designed to 
                                help you discover opportunities faster and make more informed decisions.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="px-8 pb-12 bg-gradient-to-b from-white via-indigo-100/80 to-white">
                    <div className="mx-auto max-w-6xl">
                        <div className="mb-8 text-center">
                            <p className="text-2xl font-bold uppercase tracking-wide text-blue-600">
                                Why choose us
                            </p>

                            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 md:text-4xl">
                                Built for clarity, speed, and reliability
                            </h2>

                            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500">
                                We focus on making tender discovery easier, faster, and more useful for businesses 
                                looking for public procurement opportunities.
                            </p>
                        </div>

                        <WhyUsCard />
                    </div>
                </section>
            </main>

            <SideBar />
            <Footer />
            <WhatsApp />
            <BlurEffect />
        </div>
    );
};
