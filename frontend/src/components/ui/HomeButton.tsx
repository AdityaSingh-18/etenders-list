import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react';

export const HomeButton = () => {

    const navigate = useNavigate();

    return (
        <div className="fixed top-4 right-4 z-20">
            <button
                onClick={() => navigate("/")}
                className="group flex items-center gap-2 rounded-full border border-slate-200 bg-white 
                px-4 py-1.5 shadow-md shadow-slate-200 transition-all duration-200 cursor-pointer"
            >
                <Home size={18}
                    className="text-blue-600"
                />
                <span className="font-semibold text-[17px] text-slate-700">
                    Home
                </span>
            </button>
        </div>
    )
}
