export async function resolve(specifier, context, next) {
  if (/^\.\.?\//.test(specifier) && !/\.[a-z]+$/.test(specifier)) {
    try { return await next(specifier + ".ts", context); } catch { /* jatuh ke default */ }
  }
  return next(specifier, context);
}
// Wrangler mengimpor JSON tanpa atribut; Node memintanya.
export async function load(url, context, next) {
  if (url.endsWith(".json")) return next(url, { ...context, importAttributes: { type: "json" } });
  return next(url, context);
}
