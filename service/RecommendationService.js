/**
 * recommend(): similaridade com os filmes que o usuário avaliou.
 * recommendByRules(): pontuação por preferências, para comparar.
 */

import MovieService from "./MovieService.js";
import RatingService from "./RatingService.js";
import EmbeddingService from "./EmbeddingService.js";
import VectorService from "./VectorService.js";

// Peso de cada critério; a soma máxima é 100
const WEIGHTS = { genre: 60, director: 25, year: 10, rating: 5 };

function scoreMovie(movie, user) {
    const genres = movie.genres.filter((g) => user.favoriteGenres.includes(g));
    const director = user.favoriteDirectors.includes(movie.director);
    const [start, end] = user.preferredYears;
    const inPeriod = movie.year >= start && movie.year <= end;

    const score =
        WEIGHTS.genre * (genres.length / movie.genres.length) +
        WEIGHTS.director * Number(director) +
        WEIGHTS.year * Number(inPeriod) +
        WEIGHTS.rating * (movie.rating / 10);

    return { movie, score: Math.round(score), genres, director };
}

const RecommendationService = {
    async recommend(user, limit = 5) {
        const [movies, ratings] = await Promise.all([
            MovieService.getAll(),
            RatingService.getByUser(user.id)
        ]);

        // Sem avaliações não há perfil para comparar: usa as regras
        if (!ratings.length) return this.recommendByRules(user, limit);

        const vectors = EmbeddingService.embedMovies(movies);
        const taste = VectorService.weightedAverage(
            ratings.map((r) => vectors.get(r.movieId)),
            ratings.map((r) => r.rating));
        const watched = await RatingService.getWatchedIds(user.id);

        return movies
            .filter((movie) => !watched.has(movie.id))
            .map((movie) => ({
                ...scoreMovie(movie, user), // mantém o motivo exibido no card
                score: Math.round(100 *
                    VectorService.cosineSimilarity(taste, vectors.get(movie.id)))
            }))
            .filter((item) => item.score > 0)
            .sort((a, b) => b.score - a.score || b.movie.rating - a.movie.rating)
            .slice(0, limit);
    },

    async recommendByRules(user, limit = 5) {
        const [movies, watched] = await Promise.all([
            MovieService.getAll(),
            RatingService.getWatchedIds(user.id)
        ]);

        return movies
            .filter((movie) => !watched.has(movie.id))
            .map((movie) => scoreMovie(movie, user))
            // só recomenda se houver gênero ou diretor em comum
            .filter((item) => item.genres.length || item.director)
            .sort((a, b) => b.score - a.score || b.movie.rating - a.movie.rating)
            .slice(0, limit);
    }
};

export default RecommendationService;