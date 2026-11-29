// Convert pricing results and parameters to CSV and trigger browser download
export function exportPricingResultToCSV(result, parameters) {
    const { stocks, times, prices, regions, NS, NT } = result;

    // Build parameter metadata
    const rows = [
        "# Pricing Parameters",
        ...Object.entries(parameters).map(([key, value]) => `# ${key}=${value}`),
        "",
        "time,stock,price,region",
    ];

    // Build pricing data
    for (let n = 0; n <= NT; n++) {
        for (let i = 0; i <= NS; i++) {
            const index = n * (NS + 1) + i;

            rows.push([times[n], stocks[i], prices[index], regions[index]].join(","));
        }
    }

    const csv = rows.join("\n");

    const blob = new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const timestamp = new Date()
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}Z$/, "")
        .replace("T", "_");

    link.href = url;
    link.download = `cb_pricing_${timestamp}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
}
