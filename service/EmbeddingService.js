/**
 * Transforma filmes em vetores a partir de gêneros, palavras-chave
 * e diretor. São vetores montados à mão, não embeddings de um modelo.
 */

const features = (movie) => [
    ...movie.genres.map((genre) => `genre:${genre}`),
    ...movie.keywords.map((keyword) => `keyword:${keyword}`),
    `director:${movie.director}`
];

const EmbeddingService = {
    /** Retorna um Map de id do filme para o vetor dele. */
    embedMovies(movies) {
        const vocabulary = [...new Set(movies.flatMap(features))];

        return new Map(movies.map((movie) => {
            const own = new Set(features(movie));
            return [movie.id, vocabulary.map((term) => Number(own.has(term)))];
        }));
    }
};

export default EmbeddingService;