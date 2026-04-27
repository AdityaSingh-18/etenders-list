import { useTender } from "../../context/tenderContext";

type Props = {
    sortBy: "start_date" | "end_date";
    orderBy: "latest" | "oldest";
    onChange: (sortBy: "start_date" | "end_date", orderBy: "latest" | "oldest") => void;
};

export const FilterTenders = ({ sortBy, orderBy, onChange }: Props) => {
    const {currentTender, currentPage, totalCount} = useTender();

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const [sort, ord] = e.target.value.split("-");

        onChange(
            sort as "start_date" | "end_date",
            ord as "latest" | "oldest"
        );
    };

    const start = (currentPage[currentTender] - 1) * 10 + 1;
    const end = Math.min(currentPage[currentTender] * 10, totalCount[currentTender]);

    return (
        <div className="flex justify-between items-center mx-4 mb-2">
            <h2 className="font-semibold text-slate-600">
                Showing <span className="text-green-600">{start}-{end}</span> tenders of <span className="text-blue-600">{totalCount[currentTender]}</span> tenders
            </h2>

            <select
                value={`${sortBy}-${orderBy}`}
                onChange={handleFilterChange}
                className="px-3 py-2 border border-slate-300 rounded-lg bg-white text-sm"
            >
                <option value="start_date-latest">Start Date: Latest</option>
                <option value="start_date-oldest">Start Date: Oldest</option>
                <option value="end_date-latest">End Date: Latest</option>
                <option value="end_date-oldest">End Date: Oldest</option>
            </select>
        </div>
    )
}