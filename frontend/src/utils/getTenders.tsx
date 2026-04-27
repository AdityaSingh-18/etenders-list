import axios from "axios";
import { useTender } from "../context/tenderContext";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const fetchTenders = async () => {
    const {
        currentTender,
        setTenders,
        currentPage,
        setTotalPages,
        setTotalCount,
        setLoading,
        filterTenders
    } = useTender();

    const { sortBy, orderBy } = filterTenders[currentTender];

    try {
        setLoading(true);

        const [res] = await Promise.all([
            axios.get(`${BACKEND_URL}/api/${currentTender}-tenders`, {
                params: { 
                    page: currentPage[currentTender],
                    sortBy,
                    orderBy
                }
            }),
            new Promise(resolve => setTimeout(resolve, 500))
        ]);
        
        const limit = 10;
        
        setTenders(prev => ({
            ...prev,
            [currentTender]: res.data.data
        }));

        setTotalPages(prev => ({
            ...prev,
            [currentTender]: Math.ceil(res.data.totalCount / limit)
        }));

        setTotalCount(prev => ({
            ...prev,
            [currentTender] : res.data.totalCount
        }));
    }
    catch (err) {
        setTenders(prev => ({
            ...prev,
            [currentTender] : []
        }))
    } 
    finally {
        setLoading(false);
    }
};