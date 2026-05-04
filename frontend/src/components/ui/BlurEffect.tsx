export const BlurEffect = ({sidebarOpen: sidebarOpen, setSidebarOpen: setSidebarOpen}) => {
    return (
        <>
            {sidebarOpen && (
                <div onClick={() => setSidebarOpen(false)} 
                    className="lg:hidden z-50 fixed inset-0 bg-white/10 backdrop-blur-xs" />
            )}
        </>
    )
}
