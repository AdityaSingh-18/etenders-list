import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        q: "What is TendersHub?",
        a: "TendersHub helps you find and track tenders from official government portals in one place.",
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
        q: "Do I need an account to use TendersHub?",
        a: "You can browse tenders without an account, but signing up helps you track and manage them easily.",
    },
];

export const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="bg-white px-4 md:px-8 py-8 md:py-12">
            <div className="mx-auto max-w-4xl">
                <div className="mb-10 text-center md:mb-12">
                    <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 
                        text-sm font-semibold text-blue-600">
                        FAQs
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 md:text-5xl">
                        Frequently Asked{" "}
                        <span className="text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 
                            bg-clip-text">
                            Questions
                        </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg">
                        Everything you need to know about using TendersHub.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => {
                        const isOpen = openIndex === i;

                        return (
                            <div key={faq.q} className={`rounded-2xl border border-slate-200 bg-white shadow-md 
                                transition-all duration-300 ${isOpen ? "shadow-indigo-100" : "shadow-slate-100"}`}
                            >
                                <button
                                    type="button"
                                    onClick={() => setOpenIndex(isOpen ? null : i)}
                                    aria-expanded={isOpen}
                                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3 
                                        text-left md:px-6"
                                >
                                    <span className={`font-semibold transition-colors duration-300 md:text-xl 
                                        ${isOpen ? "text-blue-600" : "text-slate-700"}`}
                                    >
                                        {faq.q}
                                    </span>

                                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full 
                                        transition-colors duration-300 bg-blue-50 text-blue-600" 
                                    >
                                        <ChevronDown className={`size-5 transition-transform duration-300 
                                            ${isOpen ? "rotate-180" : ""}`}
                                        />
                                    </span>
                                </button>

                                <div className={`overflow-hidden transition-all duration-300 ease-in-out 
                                    ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                                >
                                    <p className="px-4 pb-4 pr-12 text-[14px] leading-relaxed text-slate-600 
                                        md:px-6 md:pr-16 md:text-base">
                                        {faq.a}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
