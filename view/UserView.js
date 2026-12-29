/** Mostra o perfil do usuário no cabeçalho e na seção "Meu perfil". */

import { genreLabel } from "./genreLabels.js";

const $ = (selector) => document.querySelector(selector);

function tag(text) {
    const node = document.createElement("span");
    node.textContent = text;
    return node;
}

const UserView = {
    /** Cria o seletor de usuário dentro do cartão de perfil. */
    renderSelector(users, onChange) {
        const select = document.createElement("select");
        select.id = "userSelect";
        select.setAttribute("aria-label", "Trocar de usuário");
        select.append(...users.map((user) => new Option(user.name, user.id)));
        select.addEventListener("change", () => onChange(select.value));

        $(".profile-content").append(select);
    },

    renderProfile(user) {
        $("#profileButton .avatar").textContent = user.avatar;
        $(".profile-avatar").textContent = user.avatar;
        $(".profile-content h3").textContent = user.name;
        $(".profile-content p").textContent = user.profileDescription;
        $("#userSelect").value = user.id;

        $("#userPreferences").replaceChildren(
            ...user.favoriteGenres.map((genre) => tag(genreLabel(genre))),
            ...user.favoriteDirectors.map((director) => tag(`🎬 ${director}`))
        );
    },

    renderStats({ watched, average }) {
        const text = `${watched} filmes assistidos • nota média ${average.toFixed(1)}`;

        $("#userPreferences").append(tag(text));
    },

    renderRatingCount(total) {
        $("#ratingCount").textContent = total;
    },

    showError() {
        $("#userPreferences").replaceChildren(
            tag("Não foi possível carregar o perfil."));
    }
};

export default UserView;