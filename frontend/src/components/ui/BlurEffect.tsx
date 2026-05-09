import { useUiStore } from "../../store/useUIStore";

export const BlurEffect = () => {
    const sidebarOpen = useUiStore((state) => state.sidebarOpen);
    const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);

    return (
        <>
            {sidebarOpen && (
                <div onClick={() => setSidebarOpen(false)} 
                    className="lg:hidden z-40 fixed inset-0 bg-white/10 backdrop-blur-xs" />
            )}
        </>
    )
}
