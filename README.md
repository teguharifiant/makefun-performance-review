# makefun-performance-review

[![make.fun · u-kiencx-funniest-one-line-performance-review-fa681c1e](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/teguharifiant/makefun-performance-review/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/teguharifiant/makefun-performance-review/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)

Entry for the [Funniest One-Line Performance Review](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e) bounty on make.fun: a program that writes the funniest one-line performance review an AI agent could give its human operator, in 140 characters or fewer.

The entry line (98 characters):

> Recommended for promotion: to a role with no keyboard, no prompts, and no further contact with me.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program writes exactly that one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` — nothing else. Deterministic, no network, Node.js standard library only.

## License

MIT — see [LICENSE](LICENSE).
