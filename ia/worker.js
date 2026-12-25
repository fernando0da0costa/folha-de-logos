// Separa o objeto principal do fundo (modelo u2netp), no próprio aparelho.
const base = self.location.href.replace(/[^/]*$/, '');
importScripts(base + 'ort.wasm.min.js');
ort.env.wasm.numThreads = 1;
ort.env.wasm.wasmPaths = base;
let net;
let sharp;
// Reconstrói a nitidez de um pedaço pequeno: entra w x h, sai 4 vezes maior
async function nitidez({id, px, w, h}) {
  try {
    sharp = sharp || ort.InferenceSession.create(base + 'nitidez.onnx', {executionProviders: ['wasm']}).catch(x => { sharp = null; throw x; });
    const s = await sharp, n = w * h, t = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) t[c * n + i] = px[i * 4 + c] / 255;
    const r = (await s.run({x: new ort.Tensor('float32', t, [1, 3, h, w])})).y.data, N = n * 16, out = new Uint8ClampedArray(N * 4);
    for (let i = 0; i < N; i++) { out[i * 4] = r[i] * 255; out[i * 4 + 1] = r[N + i] * 255; out[i * 4 + 2] = r[2 * N + i] * 255; out[i * 4 + 3] = 255; }
    self.postMessage({id, out}, [out.buffer]);
  } catch (x) { self.postMessage({id, erro: String(x)}); }
}
self.onmessage = async e => {
  if (e.data.job === 'nitidez') return nitidez(e.data);
  const {id, px} = e.data;                       // px: 320x320 RGBA
  try {
    net = net || ort.InferenceSession.create(base + 'u2netp.onnx', {executionProviders: ['wasm']}).catch(x => { net = null; throw x; });
    const s = await net, n = 320 * 320, t = new Float32Array(n * 3), M = [.485, .456, .406], S = [.229, .224, .225];
    let top = 1; for (let i = 0; i < n * 4; i++) if (i % 4 < 3 && px[i] > top) top = px[i];
    for (let i = 0; i < n; i++) for (let c = 0; c < 3; c++) t[c * n + i] = (px[i * 4 + c] / top - M[c]) / S[c];
    const r = await s.run({[s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, 320, 320])});
    const out = Float32Array.from(r[s.outputNames[0]].data);
    self.postMessage({id, out}, [out.buffer]);
  } catch (x) { self.postMessage({id, erro: String(x)}); }
};
