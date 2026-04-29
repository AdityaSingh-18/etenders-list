import { useTender } from "../../../context/tenderContext";
import { FilterTenders } from "../../ui/FilterTenders";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";
import { useNavigate } from "react-router-dom";

export const RajasthanTendersCard = ({ data }: { data: any[] }) => {
    const { currentTender, filterTenders, setFilterTenders } = useTender();
    const { sortBy, orderBy } = filterTenders[currentTender];

     const navigate = useNavigate();

    const handleFilter = (
        sortBy: "start_date" | "end_date",
        orderBy: "latest" | "oldest"
    ) => {
        setFilterTenders(prev => ({
            ...prev,
            [currentTender]: { sortBy, orderBy }
        }));
    };

    return (
        <>
            <h1 className="text-3xl font-semibold text-blue-500 mx-4 my-1 tracking-wide">
                Rajasthan Government Tenders
            </h1>
            <p className="mx-4 mb-4 italic text-slate-700">
                Latest tenders from Rajasthan eProcurement
            </p>

            <FilterTenders sortBy={sortBy} orderBy={orderBy} onChange={handleFilter}/>

            <div className="flex flex-col gap-4 pb-4 overflow-y-auto">
                {data.map((tender) => {
                    return(
                        <article key={tender.id} className="px-8 py-6 border border-slate-200 bg-white rounded-2xl shadow-md">
                            <div className="flex justify-between">
                                <div className="w-[50%] space-y-1">
                                    <p className="text-sm font-medium text-slate-500">
                                        Title
                                    </p>
                                    <h2 className="text-slate-700 break-words whitespace-normal">
                                        {tender.title}
                                    </h2>
                                </div>

                                <div className="w-[40%] space-y-1">
                                    <p className="text-sm font-medium text-slate-500">
                                        Reference Number
                                    </p>
                                    <p className="text-sm text-slate-700 break-words whitespace-normal">
                                        {tender.reference_number}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="w-[90%] flex justify-between mt-6 border-t border-slate-100">
                                <div className="w-[50%] space-y-1 text-sm">
                                    <p className="font-medium text-slate-600">
                                        Start Date
                                    </p>
                                    <p className="font-semibold text-green-500">
                                        {formatDateAndTime(tender.start_date)}
                                    </p>
                                </div>
                                
                                <div className="w-[40%] text-sm space-y-1">
                                    <p className="font-medium text-slate-600">
                                        End Date
                                    </p>
                                    <p className="font-semibold text-red-500">
                                        {formatDateAndTime(tender.end_date)}
                                    </p>
                                </div>
                                </div>

                                <button onClick={() => navigate(`/rajasthan-tenders/${tender.id}`)} className="p-2 bg-orange-500 text-slate-50 border hover:border-orange-500 hover:bg-slate-50 hover:text-slate-900 cursor-pointer">
                                    View More Details
                                </button>
                            </div>
                        </article>
                    )}
                )}
            </div>
        </>
    )
}
