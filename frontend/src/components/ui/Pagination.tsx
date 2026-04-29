import { useTender } from "../../context/tenderContext";
import { getPagination } from "../../utils/paginate";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const Pagination = () => {
    const { currentTender, currentPage, setCurrentPage, totalPages } = useTender();

    const page  = currentPage[currentTender]  ?? 1;
    const total = totalPages[currentTender]   ?? 1;
    const pages = getPagination(page, total);

    const goTo = (next: number) => {
        if (next < 1 || next > total) return;
        setCurrentPage((prev) => ({ ...prev, [currentTender]: next }));
    };

    if (total <= 1) return null;          // nothing to paginate

    return (
        <nav
            aria-label="Pagination"
            className="flex justify-center items-center gap-1.5"
        >
            {/* Prev */}
            <PaginationButton
                onClick={() => goTo(page - 1)}
                disabled={page === 1}
                aria-label="Previous page"
            >
                <ChevronLeft size={16} />
                <span className="hidden sm:inline text-sm">Prev</span>
            </PaginationButton>

            {/* Page numbers */}
            {pages.map((p, i) =>
                p === "..." ? (
                    <span
                        key={`ellipsis-${i}`}
                        className="w-6 h-6 flex items-center justify-center text-slate-400
                                   text-2xl select-none"
                    >
                        ···
                    </span>
                ) : (
                    <button
                        key={`page-${p}`}
                        onClick={() => goTo(p as number)}
                        aria-label={`Page ${p}`}
                        aria-current={p === page ? "page" : undefined}
                        className={`w-9 h-9 rounded-lg text-sm font-medium border
                                    transition-all duration-150 focus:outline-none
                                    focus:ring-2 focus:ring-blue-400 cursor-pointer
                                    ${p === page
                                        ? `bg-blue-600 text-white border-blue-600
                                           shadow-md shadow-blue-200 scale-105`
                                        : `bg-white text-slate-600 border-slate-300
                                           hover:bg-slate-50 hover:border-slate-400`
                                    }`}
                    >
                        {p}
                    </button>
                )
            )}

            {/* Next */}
            <PaginationButton
                onClick={() => goTo(page + 1)}
                disabled={page === total}
                aria-label="Next page"
            >
                <span className="hidden sm:inline text-sm">Next</span>
                <ChevronRight size={16} />
            </PaginationButton>
        </nav>
    );
};

/* ── Shared Prev / Next button ── */
type PBProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const PaginationButton = ({ children, disabled, ...rest }: PBProps) => (
    <button
        disabled={disabled}
        {...rest}
        className={`flex items-center gap-1 px-3 h-9 rounded-lg border text-sm font-medium
                    transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-400
                    ${disabled
                        ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                        : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50 hover:border-slate-400 cursor-pointer"
                    }`}
    >
        {children}
    </button>
);