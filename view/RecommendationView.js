/** Desenha a seção "Recomendados". */

import { createCard } from "./MovieView.js";
import { genreLabel } from "./genreLabels.js";

const $ = (selector) => document.querySelector(selector);

function reason({ genres, director }) {
    const parts = genres.map(genreLabel);
    if (director) parts.push("diretor favorito");
    return parts.join(", ");
}

function createRecommendation(item) {
    const card = createCard(item.movie);
    const text = document.createElement("div");

    text.className = "movie-meta";
    text.textContent = reason(item)
        ? `${item.score}% similar: ${reason(item)}`
        : `${item.score}% similar`;
    card.querySelector(".movie-content").append(text);

    return card;
}

const RecommendationView = {
    render(items, userName) {
        $("#recommendationGrid").replaceChildren(...items.map(createRecommendation));
        $("#recommendationCount").textContent = items.length;
        $("#recommendationInfo span:last-child").textContent = items.length
            ? `Recomendações para ${userName}, com base nos filmes avaliados.`
            : `Nenhuma recomendação nova para ${userName}.`;
    },

    showError() {
        $("#recommendationInfo span:last-child").textContent =
            "Não foi possível gerar as recomendações.";
    }
};

export default RecommendationView;