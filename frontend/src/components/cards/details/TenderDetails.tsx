import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const TenderDetails = () => {
    const { id } = useParams();
    const [details, setDetails] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await axios.get(
                    `${BACKEND_URL}/api/rajasthan-tenders/${id}`
                );
                setDetails(res.data);
            } catch (err) {
                console.error("Error fetching details", err);
            }
        };

        fetchDetails();
    }, [id]);

    if (!details) return <div>Loading...</div>;

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">{details.title}</h1>

            <div className="grid gap-2">
                <p>
                    <b>Reference:</b> {details.reference_number}
                </p>
                <p>
                    <b>Organisation:</b> {details.organisation_chain}
                </p>
                <p>
                    <b>Type:</b> {details.tender_type}
                </p>
                <p>
                    <b>Category:</b> {details.category}
                </p>
                <p>
                    <b>Value:</b> ₹{details.tender_value}
                </p>
                <p>
                    <b>Location:</b> {details.location}
                </p>

                <hr className="my-2" />

                <p>
                    <b>Work Description:</b>
                </p>
                <p>{details.work_description}</p>

                <hr className="my-2" />

                <p>
                    <b>Start Date:</b> {details.bid_start}
                </p>
                <p>
                    <b>End Date:</b> {details.bid_end}
                </p>

                <p>
                    <b>Published:</b> {details.published}
                </p>

                <hr className="my-2" />

                <p>
                    <b>Authority:</b> {details.name}
                </p>
                <p>
                    <b>Address:</b> {details.address}
                </p>
            </div>
        </div>
    );
};
