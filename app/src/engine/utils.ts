export function getGolesPoisson(esperanzaGol: number): number {
    const L = Math.exp(-esperanzaGol);
    let k = 0;
    let p = 1.0;
    while (p > L) {
        k++;
        p *= Math.random();
    }
    return k - 1;
}

export function randomGauss(mean = 0, stdev = 1): number {
    const u = 1 - Math.random();
    const v = Math.random();
    const z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdev + mean;
}

export function getWeightedRandomIndices(indices: number[], weights: number[], count: number): number[] {
    const selected = new Set<number>();
    while (selected.size < count) {
        let sum = weights.reduce((a, b) => a + b, 0);
        let r = Math.random() * sum;
        let chosen = indices[indices.length - 1];
        
        for (let i = 0; i < indices.length; i++) {
            r -= weights[i];
            if (r <= 0) {
                chosen = indices[i];
                break;
            }
        }
        selected.add(chosen);
    }
    return Array.from(selected);
}

export function getCombinations<T>(array: T[]): [T, T][] {
    const results: [T, T][] = [];
    for (let i = 0; i < array.length - 1; i++) {
        for (let j = i + 1; j < array.length; j++) {
            results.push([array[i], array[j]]);
        }
    }
    return results;
}