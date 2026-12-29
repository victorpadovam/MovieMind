
/**
 * MovieMind
 * Constantes de eventos da aplicação
 *
 * Centraliza os eventos utilizados para comunicação
 * entre controllers, services e views.
 */

const EVENTS = {

    // =========================================
    // USUARIOS
    // =========================================

    USER_SELECTED: "user:selected",

    USER_LOADED: "user:loaded",

    USER_UPDATED: "user:updated",

    USER_PREFERENCES_UPDATED: "user:preferences:updated",


    // =========================================
    // FILMES
    // =========================================

    MOVIES_LOADED: "movies:loaded",

    MOVIE_SELECTED: "movie:selected",

    MOVIE_SEARCHED: "movie:searched",

    MOVIE_FILTERED: "movie:filtered",

    MOVIE_RATED: "movie:rated",

    MOVIE_WATCHED: "movie:watched",


    // =========================================
    // RECOMENDACOES
    // =========================================

    RECOMMENDATIONS_REQUESTED: "recommendations:requested",

    RECOMMENDATIONS_GENERATED: "recommendations:generated",

    RECOMMENDATIONS_UPDATED: "recommendations:updated",

    RECOMMENDATIONS_ERROR: "recommendations:error",


    // =========================================
    // EMBEDDINGS E VETORES
    // =========================================

    EMBEDDINGS_GENERATION_STARTED: "embeddings:generation:started",

    EMBEDDINGS_GENERATED: "embeddings:generated",

    VECTORS_SEARCH_STARTED: "vectors:search:started",

    VECTORS_SEARCH_COMPLETED: "vectors:search:completed",


    // =========================================
    // MODELO DE IA
    // =========================================

    MODEL_TRAINING_STARTED: "model:training:started",

    MODEL_TRAINING_PROGRESS: "model:training:progress",

    MODEL_TRAINING_COMPLETED: "model:training:completed",

    MODEL_TRAINING_ERROR: "model:training:error",

    MODEL_PREDICTION_STARTED: "model:prediction:started",

    MODEL_PREDICTION_COMPLETED: "model:prediction:completed",

    MODEL_PREDICTION_ERROR: "model:prediction:error",


    // =========================================
    // APLICACAO
    // =========================================

    APP_INITIALIZED: "app:initialized",

    APP_LOADING: "app:loading",

    APP_LOADED: "app:loaded",

    APP_ERROR: "app:error"

};

export default EVENTS;
