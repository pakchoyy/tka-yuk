export async function resolve(specifier, context, next) {
  if (/^\.\.?\//.test(specifier) && !/\.[a-z]+$/.test(specifier)) {
    try { return await next(specifier + ".ts", context); } catch { /* jatuh ke default */ }
  }
  return next(specifier, context);
}
// Wrangler mengimpor JSON tanpa atribut; Node memintanya.
export async function load(url, context, next) {
  // Berkas gambar dibaca sebagai data, sama seperti aturan Data di wrangler.toml.
  if (/\.(webp|png|ico|jpg|woff2)$/.test(url)) return { format: "module", shortCircuit: true, source: `import { readFileSync } from "node:fs"; export default new Uint8Array(readFileSync(new URL(${JSON.stringify(url)}))).buffer;` };
  if (url.endsWith(".txt")) return { format: "module", shortCircuit: true, source: `import { readFileSync } from "node:fs"; export default readFileSync(new URL(${JSON.stringify(url)}), "utf8");` };
  if (url.endsWith(".json")) return next(url, { ...context, importAttributes: { type: "json" } });
  return next(url, context);
}
