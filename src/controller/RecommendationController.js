/** Gera recomendações quando o usuário é carregado ou trocado. */

import RecommendationService from "../../service/RecommendationService.js";
import RecommendationView from "../../view/RecommendationView.js";
import Events, { EVENTS } from "../../events/events.js";

let currentUser = null;

async function update() {
    if (!currentUser) return;

    try {
        const items = await RecommendationService.recommend(currentUser);
        RecommendationView.render(items, currentUser.name);
        Events.emit(EVENTS.RECOMMENDATIONS_GENERATED, { items });
    } catch (error) {
        console.error(error);
        RecommendationView.showError();
        Events.emit(EVENTS.RECOMMENDATIONS_ERROR, { error });
    }
}

function onUser(event) {
    currentUser = event.detail.user;
    update();
}

const RecommendationController = {
    init() {
        Events.on(EVENTS.USER_LOADED, onUser);
        Events.on(EVENTS.USER_SELECTED, onUser);

        document.querySelector("#refreshRecommendations")
            .addEventListener("click", update);

        document.querySelector("#recommendButton").addEventListener("click", () =>
            document.querySelector("#recomendacoes")
                .scrollIntoView({ behavior: "smooth" }));
    }
};

export default RecommendationController;