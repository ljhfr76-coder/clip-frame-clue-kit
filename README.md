# clip-frame-clue-kit

Zero-dependency ESM helpers for extracting high-signal tokens from translated or ad-renamed vertical video captions and generating exact Boolean reverse-search queries.

- **Interactive Query Sandbox**: https://ljhfr76-coder.github.io/clip-frame-clue-kit/
- **Full Browser-Local Workbench**: [ShotClue](https://shotclue.com/) · [30 Viral Ad Plot Finders](https://shotclue.com/find) · [Title Formula Decoder](https://shotclue.com/title-formula-decoder)

## Quick Start (ESM / jsDelivr)

```js
import { extractClueTokens, buildBooleanSearchQuery } from "https://cdn.jsdelivr.net/gh/ljhfr76-coder/clip-frame-clue-kit@v1.0.0/src/normalize-title.mjs";

const tokens = extractClueTokens("After the Divorce, My Secret Billionaire Husband Regretted Everything");
console.log(buildBooleanSearchQuery(tokens));
```

## License

MIT
