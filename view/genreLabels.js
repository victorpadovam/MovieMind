/** Nomes dos gêneros em português, usados pelas views. */
const GENRE_LABELS = {
    "Sci-Fi": "Ficção científica",
    Action: "Ação",
    Adventure: "Aventura",
    Animation: "Animação",
    Comedy: "Comédia",
    Fantasy: "Fantasia",
    History: "História",
    Thriller: "Suspense",
    War: "Guerra"
};

export const genreLabel = (genre) => GENRE_LABELS[genre] ?? genre;