import { useEffect, useState } from "react";
import { Activity, Search, ShieldCheck, ClipboardList } from "lucide-react";

const cards = [
    {
        title: "Real-Time Updates",
        desc: "Get latest tenders instantly as they are published on official government portals in real time.",
        icon: <Activity size={32} />,
    },
    {
        title: "Smart Search",
        desc: "Search tenders using keywords, categories, and filters to quickly find relevant opportunities.",
        icon: <Search size={32} />,
    },
    {
        title: "Verified Sources",
        desc: `All tenders are sourced directly from trusted government portals, ensuring accurate, reliable, 
            and up-to-date information.`,
        icon: <ShieldCheck size={32} />,
    },
    {
        title: "Easy Tracking",
        desc: `Track tenders you are interested in and stay updated on deadlines without checking multiple 
            sources repeatedly.`,
        icon: <ClipboardList size={32} />,
    },
];

export const WhyUsCard = () => {

    const [activeCard, setActiveCard] = useState(0);
    
    useEffect(() => {
        const cardInterval = setInterval(() => {
            setActiveCard((prev) => (prev + 1) % cards.length);
        }, 1200);
        return () => clearInterval(cardInterval);
    }, []);

    return (
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((v, i) => (
                <div key={v.title} className={`rounded-2xl bg-white flex items-start gap-4 
                    ${activeCard === i ? "-translate-y-2 border-indigo-400 shadow-lg shadow-indigo-300" 
                    : "border-transparent shadow-md shadow-slate-200"} 
                    transition-all duration-500 border-t-6 px-4 md:px-6 py-3 md:py-4`}
                >
                    <div className={`shrink-0 flex size-14 items-center justify-center rounded-xl text-indigo-500 
                        transition-all duration-100 ${activeCard === i ? "text-white bg-indigo-500" : "bg-indigo-50"}`}>
                        {v.icon}
                    </div>

                    <div>
                        <h3 className={`font-semibold tracking-tight text-xl md:text-2xl font-[Poppins] 
                            transition-colors duration-300 ${activeCard === i ? "text-indigo-500" : "text-gray-700"}`}>
                            {v.title}
                        </h3>
                        
                        <p className="mt-1 md:mt-2 text-sm md:text-[15px] leading-relaxed text-slate-500">
                            {v.desc}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    )
}
