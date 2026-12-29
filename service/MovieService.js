/**
 * MovieMind
 * Carrega e disponibiliza os filmes de data/movies.json.
 */

const MOVIES_URL = new URL("../data/movies.json", import.meta.url);

let moviesPromise = null;

// Ignora maiúsculas e acentos na busca
const normalize = (text) =>
    text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();

async function fetchMovies() {
    const response = await fetch(MOVIES_URL);

    if (!response.ok) {
        throw new Error(`Erro ao carregar filmes: ${response.status}`);
    }

    return response.json();
}

const MovieService = {
    /** Retorna todos os filmes. O arquivo só é buscado uma vez. */
    getAll() {
        if (!moviesPromise) {
            moviesPromise = fetchMovies().catch((error) => {
                moviesPromise = null; // permite tentar de novo
                throw error;
            });
        }

        return moviesPromise;
    },

    async getById(id) {
        const movies = await this.getAll();
        return movies.find((movie) => movie.id === Number(id)) ?? null;
    },

    /** Filtra por título (em português ou original) e/ou gênero. */
    async search({ title = "", genre = "" } = {}) {
        const movies = await this.getAll();
        const term = normalize(title);

        return movies.filter((movie) => {
            const matchesTitle = [movie.title, movie.originalTitle]
                .some((name) => normalize(name).includes(term));
            const matchesGenre = !genre || movie.genres.includes(genre);

            return matchesTitle && matchesGenre;
        });
    }
};

export default MovieService;