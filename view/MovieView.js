/** Desenha o catálogo de filmes. Não busca dados nem aplica regras. */

import { genreLabel } from "./genreLabels.js";

// textContent evita que dados do JSON sejam interpretados como HTML
function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

export function createCard(movie) {
    const card = element("article", "movie-card");
    card.dataset.id = movie.id;

    const poster = element("div", "movie-poster");
    const image = element("img");
    image.src = movie.poster;
    image.alt = `Pôster de ${movie.title}`;
    image.loading = "lazy";
    poster.append(image, element("span", "movie-rating", `★ ${movie.rating.toFixed(1)}`));

    const genres = element("div", "movie-genres");
    genres.append(...movie.genres.map((genre) =>
        element("span", "movie-genre", genreLabel(genre))));

    const content = element("div", "movie-content");
    content.append(
        element("h3", "", movie.title),
        element("div", "movie-meta", `${movie.year} • ${movie.director}`),
        genres
    );

    card.append(poster, content);
    return card;
}

const MovieView = {
    renderCatalog(movies) {
        const grid = document.querySelector("#catalogGrid");

        if (!movies.length) {
            grid.replaceChildren(element("p", "", "Nenhum filme encontrado."));
            return;
        }

        grid.replaceChildren(...movies.map(createCard));
    },

    renderCount(total) {
        document.querySelector("#movieCount").textContent = total;
    },

    selectGenre(genre) {
        document.querySelector("#genreFilter").value = genre;
        document.querySelectorAll(".genre-card").forEach((card) =>
            card.classList.toggle("selected", card.dataset.genre === genre));
    },

    showError() {
        document.querySelector("#catalogGrid").replaceChildren(
            element("p", "", "Não foi possível carregar os filmes."));
    }
};

export default MovieView;