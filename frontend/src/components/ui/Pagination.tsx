import { useTender } from "../../context/tenderContext";
import { getPagination } from "../../utils/paginate";

export const Pagination = () => {
    const { currentPage, setCurrentPage, totalPages} = useTender();
    const pages = getPagination(currentPage, totalPages);

    return (
        <div className="flex justify-center items-center gap-2 text-slate-700 py-3">
            <button 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)} 
                className={`px-3 py-1 rounded border border-slate-400 
                    ${currentPage === 1
                        ? "bg-slate-300 cursor-not-allowed"
                        : "bg-white hover:bg-slate-200 cursor-pointer"
                    }`
                }
            >
                Prev
            </button>

            {pages.map((p, i) =>
                p === "..." ? (
                    <span key={i} className="text-xl px-1">
                        ...
                    </span>
                ) : (
                    <button
                        key={i}
                        onClick={() => setCurrentPage(p)}
                        className={`px-3 py-1 rounded border border-slate-400 cursor-pointer 
                            ${p === currentPage 
                                ? "bg-blue-500 text-white hover:bg-blue-400" 
                                : "bg-white hover:bg-slate-200"
                            }`
                        }
                    >
                        {p}
                    </button>
                )
            )}

            <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
                className={`px-3 py-1 rounded border border-slate-400
                    ${currentPage === totalPages
                        ? "bg-slate-300 cursor-not-allowed"
                        : "bg-white hover:bg-slate-200 cursor-pointer"
                    }`
                }
            >
                Next
            </button>
        </div>
    );
};