// Teste: envia os filmes ao Qdrant e busca os parecidos com o gosto de um usuário
import { readFile } from "node:fs/promises";
import EmbeddingService from "./service/EmbeddingService.js";
import VectorService from "./service/VectorService.js";

const URL_BASE = "http://localhost:6333/collections/movies";
const USER_ID = 1; // troque para testar outro usuário

const load = async (name) =>
    JSON.parse(await readFile(new URL(`./data/${name}.json`, import.meta.url)));

async function qdrant(method, path = "", body) {
    const response = await fetch(URL_BASE + path, {
        method,
        headers: { "Content-Type": "application/json" },
        body: body && JSON.stringify(body)
    });
    const data = await response.json();

    if (!response.ok) throw new Error(JSON.stringify(data));
    return data.result;
}

const movies = await load("movies");
const ratings = (await load("ratings")).filter((r) => r.userId === USER_ID);
const vectors = EmbeddingService.embedMovies(movies);

// Recria a coleção a cada execução
await qdrant("DELETE");
await qdrant("PUT", "", {
    vectors: { size: vectors.get(movies[0].id).length, distance: "Cosine" }
});

await qdrant("PUT", "/points?wait=true", {
    points: movies.map((movie) => ({
        id: movie.id,
        vector: vectors.get(movie.id),
        payload: { title: movie.title }
    }))
});

const taste = VectorService.weightedAverage(
    ratings.map((r) => vectors.get(r.movieId)),
    ratings.map((r) => r.rating));

const { points } = await qdrant("POST", "/points/query", {
    query: taste,
    limit: 5,
    with_payload: true,
    filter: { must_not: [{ has_id: ratings.filter((r) => r.watched).map((r) => r.movieId) }] }
});

console.table(points.map((p) => ({
    filme: p.payload.title,
    similaridade: `${Math.round(p.score * 100)}%`
})));