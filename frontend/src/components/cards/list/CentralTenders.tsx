import { useTender } from "../../../context/tenderContext";
import { FilterTenders } from "../../ui/FilterTenders";
import { formatDateAndTime } from "../../../utils/formatDateAndTime";

export const CentralTendersCard = ({ data }: { data: any[] }) => {
    const { currentTender, filterTenders, setFilterTenders } = useTender();
    const { sortBy, orderBy } = filterTenders[currentTender];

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
                Central Government Tenders
            </h1>
            <p className="mx-4 mb-4 italic text-slate-700">
                All India public procurement tenders
            </p>

            <FilterTenders sortBy={sortBy} orderBy={orderBy} onChange={handleFilter}/>
            
            <div className="flex flex-col gap-4 pb-5 mt-2 overflow-y-auto">
                {data.map((tender, i) => {
                    return(
                        <article key={i} className="px-8 py-6 border border-slate-200 bg-white rounded-2xl shadow-md">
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
                            <div className="flex justify-between mt-3 pt-3 border-t border-slate-100">
                                <div className="w-[50%] space-y-1 text-sm">
                                    <p className="font-medium text-slate-600">
                                        Start Date
                                    </p>
                                    <p className="font-semibold text-green-500">
                                        {formatDateAndTime(tender.start_date)}
                                    </p>
                                </div>
                                
                                <div className="w-[40%] space-y-1 text-sm">
                                    <p className="font-medium text-slate-600">
                                        End Date
                                    </p>
                                    <p className="font-semibold text-red-500">
                                        {formatDateAndTime(tender.end_date)}
                                    </p>
                                </div>
                            </div>
                        </article>
                    )}
                )}
            </div>
        </>
    )
}
 