/** Treina a rede fora da thread principal e pontua os candidatos. */

importScripts("https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js");

const EPOCHS = 50;

self.onmessage = async ({ data: { inputs, labels, candidates } }) => {
    let model, xs, ys, input, output;

    try {
        model = tf.sequential();
        model.add(tf.layers.dense({ inputShape: [inputs[0].length], units: 16, activation: "relu" }));
        model.add(tf.layers.dropout({ rate: 0.2 }));
        model.add(tf.layers.dense({ units: 1, activation: "sigmoid" }));
        model.compile({ optimizer: "adam", loss: "binaryCrossentropy" });

        xs = tf.tensor2d(inputs);
        ys = tf.tensor2d(labels, [labels.length, 1]);

        await model.fit(xs, ys, {
            epochs: EPOCHS,
            batchSize: 8,
            shuffle: true,
            callbacks: {
                onEpochEnd: (epoch, logs) => self.postMessage(
                    { type: "progress", epoch: epoch + 1, total: EPOCHS, loss: logs.loss })
            }
        });

        input = tf.tensor2d(candidates);
        output = model.predict(input);
        self.postMessage({ type: "done", scores: Array.from(await output.data()) });
    } catch (error) {
        self.postMessage({ type: "error", message: error.message });
    } finally {
        [xs, ys, input, output].forEach((tensor) => tensor?.dispose());
        model?.dispose();
    }
};