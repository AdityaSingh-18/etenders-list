import { FaWhatsapp } from "react-icons/fa"

export const WhatsApp = () => {
    return (
        <div 
            onClick={() => {window.open("https://wa.me/919305343619", "_blank")}}
            className="fixed bottom-6 right-6 z-40">
            <a target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="group cursor-pointer 
                relative flex items-center justify-center w-12 md:w-14 h-12 md:h-14 bg-green-400 hover:bg-green-500 
                text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95">
                <span className="absolute inset-0 rounded-full bg-green-400 opacity-40 animate-ping 
                    group-hover:animate-none" />
                <FaWhatsapp size={28}/>
                <span className="absolute right-16 px-3 py-1.5 bg-gray-900 text-white text-xs font-semibold rounded-lg 
                    opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    WhatsApp
                </span>
            </a>
        </div>
    )
}
