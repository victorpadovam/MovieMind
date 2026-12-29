import MovieController from "./controller/MovieController.js";
import UserController from "./controller/UserController.js";
import RecommendationController from "./controller/RecommendationController.js";
import ModelTrainingController from "./controller/ModelTrainingController.js";

console.log("MovieMind iniciado!");

document.addEventListener("DOMContentLoaded", () => {
    // Primeiro, para já escutar o evento do usuário carregado
    RecommendationController.init();
    ModelTrainingController.init();
    MovieController.init();
    UserController.init();
});