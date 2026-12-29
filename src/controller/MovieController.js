/** Liga o MovieService à MovieView e trata busca e filtros. */

import MovieService from "../../service/MovieService.js";
import MovieView from "../../view/MovieView.js";
import Events, { EVENTS } from "../../events/events.js";

const filters = { title: "", genre: "" };

async function applyFilters() {
    const movies = await MovieService.search(filters);
    MovieView.renderCatalog(movies);
}

async function filterByGenre(genre) {
    filters.genre = genre;
    MovieView.selectGenre(genre);
    await applyFilters();
    Events.emit(EVENTS.MOVIE_FILTERED, { genre });
}

function scrollToCatalog() {
    document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth" });
}

function bindEvents() {
    const search = document.querySelector("#movieSearch");

    search.addEventListener("input", async () => {
        filters.title = search.value;
        await applyFilters();
        Events.emit(EVENTS.MOVIE_SEARCHED, { title: filters.title });
    });

    document.querySelector("#genreFilter").addEventListener("change", (event) =>
        filterByGenre(event.target.value));

    document.querySelectorAll(".genre-card").forEach((card) =>
        card.addEventListener("click", async () => {
            // Clicar de novo no mesmo gênero remove o filtro
            const genre = filters.genre === card.dataset.genre ? "" : card.dataset.genre;
            await filterByGenre(genre);
            scrollToCatalog();
        }));

    document.querySelector("#exploreButton").addEventListener("click", scrollToCatalog);

    document.querySelector("#searchButton").addEventListener("click", () => {
        scrollToCatalog();
        search.focus({ preventScroll: true });
    });
}

const MovieController = {
    async init() {
        try {
            const movies = await MovieService.getAll();

            MovieView.renderCount(movies.length);
            MovieView.renderCatalog(movies);
            bindEvents();
            Events.emit(EVENTS.MOVIES_LOADED, { movies });
        } catch (error) {
            console.error(error);
            MovieView.showError();
            Events.emit(EVENTS.APP_ERROR, { error });
        }
    }
};

export default MovieController;