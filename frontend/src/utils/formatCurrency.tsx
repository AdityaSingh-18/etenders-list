export const formatCurrency = (val: number | null | undefined): string =>
    val != null && val !== (null as unknown as number)
        ? `₹${Number(val).toLocaleString("en-IN")}`
        : "—";
