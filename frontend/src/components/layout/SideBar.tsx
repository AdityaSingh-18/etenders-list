import { useState } from "react";
import {
    Menu,
    X,
    ShoppingBag,
    Landmark,
    MapPin,
    ChevronRight,
    LayoutDashboard,
    ChevronLeft,
} from "lucide-react";
import { useTender, type Tenders } from "../../context/tenderContext";

// ─── Types ────────────────────────────────────────────────────────────────────

type NavItem = {
    id: Tenders;
    label: string;
    icon: React.ReactNode;
    color: string;
    activeBg: string;
    activeText: string;
    iconBg: string;
    iconText: string;
};

// ─── Config ───────────────────────────────────────────────────────────────────

const navItems: NavItem[] = [
    {
        id: "gem",
        label: "GeM Marketplace",
        icon: <ShoppingBag size={16} />,
        color: "blue",
        activeBg: "bg-blue-700",
        activeText: "text-white",
        iconBg: "bg-blue-50 group-hover:bg-blue-100",
        iconText: "text-blue-600",
    },
    {
        id: "central",
        label: "Central Tenders",
        icon: <Landmark size={16} />,
        color: "indigo",
        activeBg: "bg-blue-700",
        activeText: "text-white",
        iconBg: "bg-indigo-50 group-hover:bg-indigo-100",
        iconText: "text-indigo-600",
    },
    {
        id: "rajasthan",
        label: "Rajasthan Tenders",
        icon: <MapPin size={16} />,
        color: "violet",
        activeBg: "bg-blue-700",
        activeText: "text-white",
        iconBg: "bg-violet-50 group-hover:bg-violet-100",
        iconText: "text-violet-600",
    },
];

// ─── Nav Button ───────────────────────────────────────────────────────────────

const NavButton = ({
    item,
    isActive,
    onClick,
    collapsed,
}: {
    item: NavItem;
    isActive: boolean;
    onClick: () => void;
    collapsed: boolean;
}) => (
    <button
        onClick={onClick}
        title={collapsed ? item.label : undefined}
        className={`group relative flex w-full items-center rounded-xl py-2.5 text-left outline-none cursor-pointer transition-all duration-300
      ${
          isActive
              ? `${item.activeBg} ${item.activeText} shadow-md shadow-blue-200`
              : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
      }
      ${collapsed ? "px-3 justify-center" : "px-3"}
    `}
    >
        {/* Icon */}
        <span
            className={`flex items-center justify-center h-8 w-8 rounded-lg shrink-0 transition-colors duration-200
        ${isActive ? "bg-white/20 text-white" : `${item.iconBg} ${item.iconText}`}
      `}
        >
            {item.icon}
        </span>

        {/* Label - with proper transition */}
        <div
            className={`flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
                collapsed
                    ? "max-w-0 opacity-0 ml-0"
                    : "max-w-[180px] opacity-100 ml-3"
            }`}
        >
            <p
                className={`text-sm font-semibold truncate ${
                    isActive ? "text-white" : "text-gray-700"
                }`}
            >
                {item.label}
            </p>
        </div>

        {/* Active indicator */}
        {!collapsed && isActive && (
            <ChevronRight size={14} className="text-white/70 shrink-0 ml-auto" />
        )}

        {/* Collapsed tooltip */}
        {collapsed && (
            <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap transition-opacity z-50 shadow-lg">
                {item.label}
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900 rotate-45" />
            </div>
        )}
    </button>
);

// ─── Sidebar Content ──────────────────────────────────────────────────────────

const SidebarContent = ({
    collapsed,
    onSelect,
}: {
    collapsed: boolean;
    onSelect?: () => void;
}) => {
    const { currentTender, setCurrentTender } = useTender();

    const handleSelect = (id: Tenders) => {
        setCurrentTender(id);
        onSelect?.();
    };

    return (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div
                className={`flex items-center py-4 border-b border-gray-100 shrink-0 transition-all duration-300 ${
                    collapsed ? "px-3 justify-center" : "px-6"
                }`}
            >
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-700 to-blue-500 flex items-center justify-center shrink-0 shadow-md shadow-blue-200">
                    <LayoutDashboard size={18} className="text-white" />
                </div>

                {/* Logo text with transition */}
                <div
                    className={`flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${
                        collapsed
                            ? "max-w-0 opacity-0 ml-0"
                            : "max-w-[180px] opacity-100 ml-3"
                    }`}
                >
                    <h1 className="text-base font-bold text-gray-900 leading-tight whitespace-nowrap">
                        E-Tenders Hub
                    </h1>
                    <p className="text-[11px] text-gray-400 whitespace-nowrap">
                        Government Tender Tracker
                    </p>
                </div>
            </div>

            {/* Nav */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
                <p
                    className={`text-[10px] font-bold uppercase tracking-widest text-gray-400 px-1 overflow-hidden transition-all duration-300 ${
                        collapsed ? "max-h-0 opacity-0 mb-0" : "max-h-4 opacity-100 mb-2"
                    }`}
                >
                    Portals
                </p>
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <NavButton
                            key={item.id}
                            item={item}
                            isActive={currentTender === item.id}
                            onClick={() => handleSelect(item.id)}
                            collapsed={collapsed}
                        />
                    ))}
                </nav>
            </div>

            {/* Footer */}
            <div
                className={`shrink-0 overflow-hidden transition-all duration-300 ${
                    collapsed
                        ? "max-h-0 opacity-0"
                        : "max-h-40 opacity-100 border-t border-gray-100"
                }`}
            >
                <div className="px-4 py-4">
                    <div className="rounded-xl bg-blue-50 border border-blue-100 px-2 py-2">
                        <p className="text-[13px] font-semibold text-blue-700 mb-0.5 whitespace-nowrap">
                            Live Data
                        </p>
                        <p className="text-[11px] text-blue-500 leading-relaxed">
                            Tenders synced from official eProcurement portals.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ─── Main Export ──────────────────────────────────────────────────────────────

export const SideBar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    return (
        <>
            {/* ── Mobile hamburger trigger ── */}
            <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-40 w-10 h-10 bg-white border border-gray-200 rounded-xl shadow-md flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors"
                aria-label="Open menu"
            >
                <Menu size={20} />
            </button>

            {/* ── Mobile overlay ── */}
            {mobileOpen && (
                <div
                    className="lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* ── Mobile drawer ── */}
            <aside
                className={`lg:hidden fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-200 shadow-xl flex flex-col transition-transform duration-300 ease-in-out
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                {/* Close button */}
                <button
                    onClick={() => setMobileOpen(false)}
                    className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg flex items-center justify-center text-gray-500 transition-colors z-10"
                    aria-label="Close menu"
                >
                    <X size={16} />
                </button>

                <SidebarContent
                    collapsed={false}
                    onSelect={() => setMobileOpen(false)}
                />
            </aside>

            {/* ── Desktop sidebar ── */}
            <aside
                className={`hidden lg:flex flex-col h-screen bg-white border-r border-gray-200 shrink-0 transition-[width] duration-300 ease-in-out relative ${
                    collapsed ? "w-[80px]" : "w-2xs"
                }`}
            >
                {/* Collapse toggle */}
                <button
                    onClick={() => setCollapsed((p) => !p)}
                    className={`absolute z-10 top-[254px] cursor-pointer bg-white border border-gray-200 rounded-md w-6 h-16 flex items-center justify-center shadow-sm hover:bg-gray-50 text-gray-500 transition-all duration-300 ease-in-out hover:text-blue-600
            ${collapsed ? "left-[72px]" : "left-[280px]"}
          `}
                    aria-label="Toggle sidebar"
                >
                    <ChevronLeft
                        size={18}
                        className={`transition-transform duration-200 ${
                            collapsed ? "rotate-180" : ""
                        }`}
                    />
                </button>

                <SidebarContent collapsed={collapsed} />
            </aside>
        </>
    );
};