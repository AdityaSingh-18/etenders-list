import { useState } from "react";
import { ChevronDown } from "lucide-react";
import FaQBackground from "../../assets/home/FaQBackground.png"

export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqs = [
        {
            q: "What is Name?",
            a: "Name helps you find and track tenders from official government portals in one place.",
        },
        {
            q: "How frequently are tenders updated?",
            a: "Tenders are updated in real-time as soon as they are published on government procurement portals.",
        },
        {
            q: "Can I filter tenders based on category or location?",
            a: "Yes, you can search and filter tenders using keywords, categories, and other relevant parameters.",
        },
        {
            q: "Are all tenders verified?",
            a: "All tenders are sourced directly from trusted government portals to ensure accuracy and reliability.",
        },
        {
            q: "Do I need an account to use Name?",
            a: "You can browse tenders without an account, but signing up helps you track and manage them easily.",
        },
    ];

    return (
        <section className="relative min-h-screen shadow-inner-3xl shadow-slate-900">
            <img src={FaQBackground} alt="background-image" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute h-10 w-full inset-0 z-10 bg-gradient-to-b from-white to-transparent" />
            <div className="absolute h-10 w-full bottom-0 z-10 bg-gradient-to-t from-white to-transparent" />
            <div className="relative pb-4 md:pb-16 pt-16 px-4 md:px-8 lg:px-20">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-bold">
                            Frequently Asked{" "}
                            <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text">
                                Questions
                            </span>
                        </h2>
                        <p className="mt-3 md:text-lg text-slate-500">
                            Everything you need to know about using Name
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => {
                            const isOpen = openIndex === i;
                            return (
                                <div key={i} className="bg-white border border-slate-200 rounded-2xl shadow-sm 
                                    transition-all duration-300"
                                >
                                    <button onClick={() => setOpenIndex(isOpen ? null : i)}
                                        className="w-full flex justify-between items-center gap-2 text-left cursor-pointer
                                        px-4 md:px-6 py-4"
                                    >
                                        <span className="font-semibold md:text-xl">
                                            {faq.q}
                                        </span>

                                        <ChevronDown size={20} className={`ml-2 shrink-0 transition-transform duration-400 
                                            ${isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"}`}
                                        />
                                    </button>

                                    <div className={`overflow-hidden transition-all duration-500 ease-in-out
                                        ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                                    >
                                        <p className="pl-4 pr-8 md:pl-6 md:pr-10 pb-4 -mt-1 text-slate-700 text-[14px] md:text-[17px] 
                                            leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};
