import { formatDateAndTime } from "../../utils/formatDateAndTime";

type Props = {
    data: any[];
};

export const RajasthanTendersCard = ({ data }: Props) => {

    return (
        <>
            <h1 className="mx-4 my-1 text-3xl font-semibold tracking-wide text-blue-500">
                Rajasthan Government Tenders
            </h1>
            <p className="mx-4 mb-8 italic text-slate-700">
                Latest tenders from Rajasthan eProcurement
            </p>
            <div className="flex flex-col overflow-y-auto my-3 gap-4">
                {data.map((tender, i) => {
                    return(
                        <article key={i} className="rounded-2xl border border-slate-200 bg-white px-8 py-6 shadow-md">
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
