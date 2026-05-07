import { Activity, Search, ShieldCheck, ClipboardList } from "lucide-react";

export const WhyUsCard = () => {
    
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

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((v, i) => (
            <div key={i} className="group rounded-2xl bg-white flex flex-col justify-center 
                gap-3 hover:-translate-y-2 transition-all duration-200 shadow-md shadow-slate-300 
                hover:shadow-lg border-t-6 border-transparent hover:border-indigo-400
                px-4 md:px-6 py-2 md:py-4"
            >
                <div className="flex text-indigo-500 group-hover:text-white">
                    <span className="p-2 group-hover:bg-indigo-500 rounded-xl bg-indigo-50">
                        {v.icon}
                    </span>
                </div>
                <h3 className="font-semibold text-lg md:text-2xl font-[Poppins
                    group-hover:text-indigo-500">
                    {v.title}
                </h3>
                <p className="text-[15px] md:text-[17px] text-slate-500">
                    {v.desc}
                </p>
            </div>
        ))}
    </div>
    )
}
