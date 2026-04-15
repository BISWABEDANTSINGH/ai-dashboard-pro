export const getNumericColumns = (data) => {
    if (!data || data.length === 0) return [];
    const sampleRow = data[0];
    return Object.keys(sampleRow).filter((key) => {
        const value = sampleRow[key];
        return !isNaN(parseFloat(value)) && isFinite(value);
    });
};

export const getCategoricalColumns = (data) => {
    if (!data || data.length === 0) return [];
    const sampleRow = data[0];
    return Object.keys(sampleRow).filter((key) => {
        const value = sampleRow[key];
        return isNaN(parseFloat(value)) || !isFinite(value);
    });
};

export const aggregateData = (data, xAxisKey, yAxisKey) => {
    if (!data || !xAxisKey || !yAxisKey) return [];
    
    const aggregated = data.reduce((acc, row) => {
        const xValue = row[xAxisKey];
        const yValue = parseFloat(row[yAxisKey]) || 0;
        
        if (!xValue) return acc;

        if (!acc[xValue]) {
            acc[xValue] = { [xAxisKey]: xValue, [yAxisKey]: 0 };
        }
        acc[xValue][yAxisKey] += yValue;
        return acc;
    }, {});

    return Object.values(aggregated).slice(0, 20);
};