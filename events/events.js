
import EVENTS from "./constants.js";

/**
 * Event Bus do MovieMind.
 *
 * Centraliza a comunicação entre os módulos da aplicação
 * utilizando eventos personalizados.
 */
const Events = {
    /**
     * Dispara um evento para os módulos interessados.
     *
     * @param {string} eventName - Nome do evento
     * @param {*} detail - Dados enviados junto ao evento
     */
    emit(eventName, detail = null) {
        const event = new CustomEvent(eventName, {
            detail
        });

        document.dispatchEvent(event);
    },

    /**
     * Registra um listener para determinado evento.
     *
     * @param {string} eventName - Nome do evento
     * @param {Function} callback - Função executada ao receber o evento
     */
    on(eventName, callback) {
        document.addEventListener(eventName, callback);
    },

    /**
     * Remove um listener registrado.
     *
     * @param {string} eventName - Nome do evento
     * @param {Function} callback - Função que será removida
     */
    off(eventName, callback) {
        document.removeEventListener(eventName, callback);
    },

    /**
     * Registra um listener que será executado apenas uma vez.
     *
     * @param {string} eventName - Nome do evento
     * @param {Function} callback - Função executada ao receber o evento
     */
    once(eventName, callback) {
        document.addEventListener(eventName, callback, {
            once: true
        });
    }
};

export { EVENTS };

export default Events;
