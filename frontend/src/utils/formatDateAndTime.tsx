export const formatDate = (date?: string | null) => {
    if (!date)     return "";
    return new Date(date).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).toUpperCase();
};

export const formatTime = (date?: string | null) => {
    if (!date)     return "";
    return new Date(date).toLocaleString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    }).toUpperCase();
};
