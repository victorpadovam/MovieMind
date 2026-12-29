/** Painel de treinamento, criado dentro da seção "Recomendados". */

let button, status, list;

const ModelTrainingView = {
    init(onTrain) {
        const panel = document.createElement("div");
        panel.style.marginTop = "30px";

        button = document.createElement("button");
        button.className = "secondary-button";
        button.textContent = "Treinar modelo (experimental)";
        button.addEventListener("click", onTrain);

        status = document.createElement("p");
        status.setAttribute("role", "status");
        list = document.createElement("ol");

        panel.append(button, status, list);
        document.querySelector("#recomendacoes").append(panel);
    },

    setTraining(training) {
        button.disabled = training;
    },

    showStatus(text) {
        status.textContent = text;
    },

    showPredictions(predictions) {
        list.replaceChildren(...predictions.map(({ movie, score }) => {
            const item = document.createElement("li");
            item.textContent = `${movie.title}: ${Math.round(score * 100)}%`;
            return item;
        }));
    }
};

export default ModelTrainingView;