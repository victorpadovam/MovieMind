/** Operações com vetores (arrays de números do mesmo tamanho). */

const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);

const VectorService = {
    /** De 0 a 1 para vetores sem valores negativos; 1 = mesma direção. */
    cosineSimilarity(a, b) {
        const size = Math.sqrt(dot(a, a)) * Math.sqrt(dot(b, b));
        return size ? dot(a, b) / size : 0;
    },

    weightedAverage(vectors, weights) {
        const total = weights.reduce((sum, w) => sum + w, 0);
        if (!total) return [];

        return vectors[0].map((_, i) =>
            vectors.reduce((sum, v, j) => sum + v[i] * weights[j], 0) / total);
    }
};

export default VectorService;