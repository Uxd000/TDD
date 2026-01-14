function aa(array) {
    const length = array.length;
    const average = array.reduce((sum, val) => sum + val, 0) / length;
    const min = Math.min(...array);
    const max = Math.max(...array);

    return {
        length: length,
        average: average,
        min: min,
        max: max
    };
}

module.exports = aa;