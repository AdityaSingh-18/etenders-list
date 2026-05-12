import { useTenderStore } from "../../store/useTenderStore";
import { getPagination } from "../../utils/paginate";

export const Pagination = () => {
    const currentPage = useTenderStore((state) => state.currentPage);
    const setCurrentPage = useTenderStore((state) => state.setCurrentPage);
    const totalPages = useTenderStore((state) => state.totalPages);
    const fetchTenders = useTenderStore((state) => state.fetchTenders);

    const pages = getPagination(currentPage, totalPages);

    const handlePageChange = async (page: number) => {
        if (page < 1 || page > totalPages || page === currentPage) return;

        setCurrentPage(page);
        await fetchTenders({ page });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center gap-2 text-slate-700 pt-4 pb-3">
            <button
                type="button"
                aria-label="Previous"
                disabled={currentPage <= 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className={`px-3 py-1 rounded border-2 border-slate-200 
                    ${currentPage === 1
                        ? "bg-slate-200 cursor-not-allowed"
                        : "bg-white hover:bg-slate-200 cursor-pointer"
                    }`
                }
            >
                Prev
            </button>

            {pages.map((p, i) =>
                p === "..." ? (
                    <span key={`dots-${i}`} className="text-xl px-1">
                        ...
                    </span>
                ) : (
                    <button
                        key={`page-${p}`}
                        type="button"
                        aria-current={p === currentPage ? "page" : undefined}
                        onClick={() => handlePageChange(p)}
                        className={`px-3 py-1 rounded border-2 border-slate-200 cursor-pointer 
                            ${p === currentPage 
                                ? "bg-blue-500 text-white hover:bg-blue-400" 
                                : "bg-white hover:bg-slate-100"
                            }`
                        }
                    >
                        {p}
                    </button>
                )
            )}

            <button
                type="button"
                aria-label="Next"
                disabled={currentPage >= totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className={`px-3 py-1 rounded border-2 border-slate-200
                    ${currentPage === totalPages
                        ? "bg-slate-200 cursor-not-allowed"
                        : "bg-white hover:bg-slate-200 cursor-pointer"
                    }`
                }
            >
                Next
            </button>
        </div>
    );
};
