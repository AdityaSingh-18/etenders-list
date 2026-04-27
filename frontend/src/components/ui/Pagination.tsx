import { getPagination } from "../../utils/paginate";

type Props = {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
};

export const Pagination = ({
    currentPage,
    totalPages,
    onPageChange
}: Props) => {
    const pages = getPagination(currentPage, totalPages);

    return (
        <div className="flex justify-center items-center gap-2 mt-6 text-slate-700">
            <button onClick={() => onPageChange(Math.max(1, currentPage - 1))} className="px-3 py-1 rounded bg-white border border-slate-400 cursor-pointer">
                Prev
            </button>

            {pages.map((p, i) =>
                p === "..." ? (
                    <span key={i} className="px-2">
                        ...
                    </span>
                ) : (
                    <button
                        key={i}
                        onClick={() => onPageChange(p)}
                        className={`px-3 py-1 rounded border border-slate-400 cursor-pointer ${p === currentPage ? "bg-blue-500 text-white" : "bg-white"}`}
                    >
                        {p}
                    </button>
                )
            )}

            <button
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                className="px-3 py-1 rounded bg-white border border-slate-400 cursor-pointer"
            >
                Next
            </button>
        </div>
    );
};