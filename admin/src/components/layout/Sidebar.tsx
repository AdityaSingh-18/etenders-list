import { useLocation, useNavigate } from "react-router-dom";
import {
    ClipboardList,
    FileText,
    LayoutGrid,
    LogOut,
    Settings,
    ShieldCheck,
    Users,
    X,
} from "lucide-react";

type SidebarProps = {
    isOpen: boolean;
    onClose: () => void;
};

const navigation = [
    {
        label: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutGrid,
    },
    {
        label: "Tenders",
        path: "/admin/tenders",
        icon: FileText,
    },
    {
        label: "Applications",
        path: "/admin/applications",
        icon: ClipboardList,
    },
    {
        label: "Users",
        path: "/admin/users",
        icon: Users,
    },
    {
        label: "Settings",
        path: "/admin/settings",
        icon: Settings,
    },
];

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    return (
        <>
            <aside className="fixed left-0 top-0 z-50 hidden h-screen w-72 border-r border-slate-200 bg-white lg:block">
                <SidebarContent onClose={onClose} />
            </aside>

            {isOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        aria-label="Close Sidebar"
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                    />

                    <aside className="absolute left-0 top-0 h-full w-72 bg-white shadow-2xl">
                        <SidebarContent
                            showCloseButton
                            onClose={onClose}
                        />
                    </aside>
                </div>
            )}
        </>
    );
};

type SidebarContentProps = {
    showCloseButton?: boolean;
    onClose: () => void;
};

function SidebarContent({
    showCloseButton = false,
    onClose,
}: SidebarContentProps) {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const admin = JSON.parse(localStorage.getItem("admin") ?? "{}");

    const handleLogout = () => {
        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin");

        navigate("/login", { replace: true });
    };

    return (
        <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-3">
                <div>
                    <h1 className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-2xl font-bold text-transparent">
                        TendersHub
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        Tender Management
                    </p>
                </div>

                {showCloseButton && (
                    <button
                        onClick={onClose}
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                    >
                        <X size={18} />
                    </button>
                )}
            </div>

            <nav className="flex-1 overflow-y-auto p-4">
                <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Main
                </p>

                <div className="space-y-2">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        const active = pathname === item.path;

                        return (
                            <button
                                key={item.path}
                                onClick={() => {
                                    navigate(item.path);
                                    onClose();
                                }}
                                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium 
                                    cursor-pointer transition-all duration-200 ${
                                    active
                                        ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md"
                                        : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                                }`}
                            >
                                <Icon size={20} />
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                {admin.role === "Super Admin" && (
                    <>
                        <div className="my-3 border-t border-slate-200" />

                        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                            System
                        </p>

                        <button
                            onClick={() => {
                                navigate("/admin/admins");
                                onClose();
                            }}
                            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium 
                                cursor-pointer transition-all duration-200 ${
                                pathname === "/admin/admins"
                                    ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md"
                                    : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700"
                            }`}
                        >
                            <ShieldCheck size={20} />
                            Admins
                        </button>
                    </>
                )}
            </nav>

            <div className="border-t border-slate-200 p-4">
                <button
                    onClick={handleLogout}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer
                        border border-red-200 bg-white px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </div>
    );
}
