/** Carrega as avaliações de data/ratings.json. */

const RATINGS_URL = new URL("../data/ratings.json", import.meta.url);

let ratingsPromise = null;

async function fetchRatings() {
    const response = await fetch(RATINGS_URL);

    if (!response.ok) {
        throw new Error(`Erro ao carregar avaliações: ${response.status}`);
    }

    return response.json();
}

const RatingService = {
    getAll() {
        if (!ratingsPromise) {
            ratingsPromise = fetchRatings().catch((error) => {
                ratingsPromise = null;
                throw error;
            });
        }

        return ratingsPromise;
    },

    async getByUser(userId) {
        const ratings = await this.getAll();
        return ratings.filter((rating) => rating.userId === Number(userId));
    },

    /** IDs dos filmes que o usuário já assistiu. */
    async getWatchedIds(userId) {
        const ratings = await this.getByUser(userId);
        return new Set(ratings.filter((r) => r.watched).map((r) => r.movieId));
    },

    /** Resumo do usuário: filmes assistidos e nota média (de 1 a 5). */
    async getUserStats(userId) {
        const ratings = await this.getByUser(userId);
        const watched = await this.getWatchedIds(userId);
        const sum = ratings.reduce((total, r) => total + r.rating, 0);

        return {
            watched: watched.size,
            average: ratings.length ? sum / ratings.length : 0
        };
    }
};

export default RatingService;