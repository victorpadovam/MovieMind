# MovieMind

Projeto de estudo de Engenharia de IA Aplicada: um catálogo de filmes no navegador que recomenda filmes de três formas diferentes, para comparar as abordagens.

Os dados (filmes, usuários e avaliações) são **de exemplo** e ficam em arquivos JSON.

## Funcionalidades

- Catálogo com busca por título (ignora acentos) e filtro por gênero
- Perfil com troca de usuário, preferências, filmes assistidos e nota média
- Recomendações por similaridade de vetores
- Treinamento experimental de uma rede neural no navegador
- Teste de busca vetorial com Qdrant (script separado)

## Tecnologias

- HTML, CSS e JavaScript (módulos ES), sem framework
- TensorFlow.js 4.22.0 em um Web Worker
- Qdrant (via Docker)
- `serve` como servidor local
- Docker

## Como rodar

Requer Node.js. O projeto foi usado com Node 22.

```bash
npm install
npm start
```

Abra o endereço mostrado no terminal (normalmente http://localhost:3000). Para parar, use `Ctrl+C`.

O treinamento precisa de internet, pois o TensorFlow.js é carregado de uma CDN.

## Estrutura

```
MovieMind/
├── data/              Dados de exemplo (movies, users, ratings)
├── events/            Barramento de eventos e constantes
├── service/           Dados e regras
├── view/              Desenho da tela
├── src/
│   ├── controller/    Ligam services e views
│   └── main.js        Ponto de entrada
├── workers/           Treinamento fora da thread principal
├── index.html
├── style.css
└── qdrant-test.mjs    Teste do banco vetorial
```

### Responsabilidades

| Camada | O que faz |
|---|---|
| Service | Carrega dados e calcula. Não mexe na tela. |
| View | Desenha a tela. Não busca dados. |
| Controller | Recebe as ações do usuário, chama o service e atualiza a view. |
| Events | Avisa os módulos sobre mudanças, como a troca de usuário. |

| Service | Responsabilidade |
|---|---|
| `MovieService` | Filmes, busca e filtro |
| `UserService` | Usuários e usuário selecionado |
| `RatingService` | Avaliações, filmes assistidos e médias |
| `EmbeddingService` | Transforma filmes em vetores |
| `VectorService` | Similaridade de cosseno e média ponderada |
| `RecommendationService` | Monta as recomendações |

## Recomendações

### 1. Regras (`recommendByRules`)

Soma pontos: gênero favorito (até 60), diretor favorito (25), período preferido (10) e nota do filme (até 5). Só entram filmes não assistidos com gênero ou diretor em comum.

É fácil de explicar, mas os pesos foram escolhidos à mão. Na tela, ela só é usada quando o usuário não tem avaliações.

### 2. Similaridade de vetores (`recommend`)

1. Cada filme vira um vetor de 0 e 1 (gêneros, palavras-chave e diretor).
2. O gosto do usuário é a média dos filmes avaliados, ponderada pela nota.
3. Os filmes não assistidos são ordenados por similaridade de cosseno.

É a usada na seção "Recomendados". A porcentagem é a similaridade, não a chance de o usuário gostar. Os motivos escritos no card (gêneros e diretor favoritos) vêm das preferências e não entram nesse cálculo.

### 3. Rede neural (experimental)

Rede com uma camada de 16 neurônios e saída sigmoide, treinada por 50 épocas em um Web Worker. Entrada: vetor do filme e um vetor indicando os filmes que combinam com as preferências do usuário. Alvo: 1 para filme avaliado com nota 4 ou mais, 0 para os demais.

## Vetor, embedding e banco vetorial

- **Vetor:** uma lista de números.
- **Embedding:** vetor que representa significado, em geral gerado por um modelo treinado. Este projeto usa vetores de características montados à mão, apesar do nome `EmbeddingService`.
- **Banco vetorial:** guarda vetores e encontra os mais parecidos. Com poucos filmes não é necessário; aqui serve para aprendizado.

## Teste com Qdrant

Com o Docker Desktop aberto, em um terminal:

```bash
docker run -p 127.0.0.1:6333:6333 qdrant/qdrant
```

Em outro, na pasta do projeto:

```bash
node qdrant-test.mjs
```

O script recria a coleção `movies`, envia os filmes e busca cinco recomendações para o usuário 1. O painel fica em http://localhost:6333/dashboard.

O aplicativo no navegador **não usa o Qdrant**; só esse script.

## Limitações

- Dados de exemplo e catálogo pequeno.
- Todas as avaliações são 4 ou 5, sem exemplos do que o usuário não gosta.
- Na rede neural, filme não avaliado é tratado como "não gostou", o que é uma suposição.
- Não há separação de dados para teste, então a qualidade das recomendações não foi medida.
- Não é possível avaliar filmes pela tela.
- Não há backend nem autenticação.

## Próximos passos

1. Avaliar filmes pela tela, incluindo notas baixas
2. Criar uma API em Node.js
3. Migrar os JSON para PostgreSQL com pgvector
4. Gerar embeddings com um modelo, usando sinopses
5. Separar dados de teste e medir as três abordagens

## Autor

Victor Padovam — [LinkedIn](https://www.linkedin.com/in/victor-padovam-b4b4b715b/)

<img width="1257" height="733" alt="Captura de Tela 2026-12-29 às 09 56 21" src="https://github.com/user-attachments/assets/4b1423f1-1af1-472f-97bb-5ab9ae3ad0ec" />
