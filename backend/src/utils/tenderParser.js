export const parseText = (v) => (v && v.trim() ? v.trim() : null);

export const parseBoolean = (v) => {
    if (!v)     return null;
    v = v.toLowerCase().trim();
    if (v === "yes")    return true;
    if (v === "no")     return false;
    return null;
};

export const parseNumber = (v) => {
    if (!v)     return null;
    const num = Number(v.replace(/[₹,]/g, "").trim());
    return isNaN(num) ? null : num;
};

export const parseIntSafe = (v) => {
    if (!v)     return null;
    const num = parseInt(v);
    return isNaN(num) ? null : num;
};

export const parseDate = (v) => {
    if (!v)     return null;
    const date = new Date(v);
    return isNaN(date.getTime()) ? null : date;
};