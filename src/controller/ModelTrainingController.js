/** Prepara os dados, chama o worker e mostra o resultado. */

import MovieService from "../../service/MovieService.js";
import UserService from "../../service/UserService.js";
import RatingService from "../../service/RatingService.js";
import EmbeddingService from "../../service/EmbeddingService.js";
import ModelTrainingView from "../../view/ModelTrainingView.js";
import Events, { EVENTS } from "../../events/events.js";

const WORKER_URL = new URL("../../workers/modelTrainingWorker.js", import.meta.url);

let currentUser = null;
let worker = null;

// Marca com 1 os filmes do catálogo que têm gênero ou diretor favorito
function embedUser(user, movies) {
    return movies.map((movie) => Number(
        user.favoriteDirectors.includes(movie.director) ||
        movie.genres.some((genre) => user.favoriteGenres.includes(genre))));
}

async function buildDataset(user) {
    const [movies, users, ratings] = await Promise.all([
        MovieService.getAll(), UserService.getAll(), RatingService.getAll()
    ]);
    const vectors = EmbeddingService.embedMovies(movies);
    const toInput = (u, movie) => [...vectors.get(movie.id), ...embedUser(u, movies)];

    const inputs = [];
    const labels = [];

    // Avaliado = 1; não avaliado = 0 (suposição: não sabemos se não gostaria)
    for (const u of users) {
        for (const movie of movies) {
            const liked = ratings.some((r) =>
                r.userId === u.id && r.movieId === movie.id && r.rating >= 4);
            inputs.push(toInput(u, movie));
            labels.push(Number(liked));
        }
    }

    const watched = await RatingService.getWatchedIds(user.id);
    const unseen = movies.filter((movie) => !watched.has(movie.id));

    return { inputs, labels, unseen, candidates: unseen.map((m) => toInput(user, m)) };
}

function finish(message) {
    worker?.terminate();
    worker = null;
    ModelTrainingView.setTraining(false);
    ModelTrainingView.showStatus(message);
}

function fail(error) {
    console.error(error);
    finish("Não foi possível treinar o modelo.");
    Events.emit(EVENTS.MODEL_TRAINING_ERROR, { error });
}

async function train() {
    if (!currentUser || worker) return;

    const user = currentUser;
    ModelTrainingView.setTraining(true);
    ModelTrainingView.showPredictions([]);
    ModelTrainingView.showStatus("Preparando os dados...");

    try {
        const { unseen, ...dataset } = await buildDataset(user);

        worker = new Worker(WORKER_URL);
        worker.onerror = (event) => fail(event.message);
        worker.onmessage = ({ data }) => {
            if (data.type === "progress") {
                ModelTrainingView.showStatus(
                    `Treinando: ${data.epoch}/${data.total} (perda ${data.loss.toFixed(3)})`);
                Events.emit(EVENTS.MODEL_TRAINING_PROGRESS, data);
            } else if (data.type === "done") {
                const predictions = unseen
                    .map((movie, i) => ({ movie, score: data.scores[i] }))
                    .sort((a, b) => b.score - a.score)
                    .slice(0, 5);

                finish(`Previsões do modelo para ${user.name}:`);
                ModelTrainingView.showPredictions(predictions);
                Events.emit(EVENTS.MODEL_TRAINING_COMPLETED, { predictions });
            } else {
                fail(data.message);
            }
        };

        worker.postMessage(dataset);
        Events.emit(EVENTS.MODEL_TRAINING_STARTED, { user });
    } catch (error) {
        fail(error);
    }
}

function onUser(event) {
    currentUser = event.detail.user;
    // Cancela um treino em andamento e limpa o resultado do usuário anterior
    finish("");
    ModelTrainingView.showPredictions([]);
}

const ModelTrainingController = {
    init() {
        ModelTrainingView.init(train);
        Events.on(EVENTS.USER_LOADED, onUser);
        Events.on(EVENTS.USER_SELECTED, onUser);
    }
};

export default ModelTrainingController;