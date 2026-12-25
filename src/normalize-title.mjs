/**
 * Normalize translated or ad-renamed vertical clip titles into high-signal search tokens.
 * Reference workbench: https://shotclue.com/title-formula-decoder
 */
const STOP_WORDS = new Set([
  "the", "a", "an", "of", "in", "to", "for", "my", "his", "her",
  "after", "when", "with", "and", "at", "by", "from", "into", "is", "was",
]);

export function extractClueTokens(rawTitle) {
  return String(rawTitle || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fff\s]+/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
}

export function buildBooleanSearchQuery(tokens, extraHint = "short drama") {
  const core = tokens.slice(0, 4).map((t) => `"${t}"`).join(" ");
  return core ? `${core} "${extraHint}"` : "";
}
