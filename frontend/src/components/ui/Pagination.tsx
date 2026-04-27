import { useTender } from "../../context/tenderContext";
import { getPagination } from "../../utils/paginate";

export const Pagination = () => {
    const {currentTender, currentPage, setCurrentPage, totalPages} = useTender();
    const pages = getPagination(currentPage[currentTender], totalPages[currentTender]);

    return (
        <div className="flex justify-center items-center gap-2 text-slate-700">
            <button 
                disabled={currentPage[currentTender] === 1}
                onClick={() => setCurrentPage(prev => ({
                        ...prev,
                        [currentTender]: currentPage[currentTender] - 1
                    })
                )} 
                className={`px-3 py-1 rounded border border-slate-400 
                    ${currentPage[currentTender] === 1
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
                        onClick={() => setCurrentPage(prev => ({
                            ...prev,
                            [currentTender]: p
                        }))}
                        className={`px-3 py-1 rounded border border-slate-400 cursor-pointer 
                            ${p === currentPage[currentTender] 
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
                disabled={currentPage[currentTender] === totalPages[currentTender]}
                onClick={() => setCurrentPage(prev => ({
                    ...prev,
                    [currentTender]: currentPage[currentTender] + 1
                }))}
                className={`px-3 py-1 rounded border border-slate-400
                    ${currentPage[currentTender] === totalPages[currentTender]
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