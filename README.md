# houseplant

[![make.fun · u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![rank](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/yipchiuwong/houseplant/rank.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)
[![reward](https://make.fun/badge/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22/yipchiuwong/houseplant/reward.svg)](https://make.fun/bounty/u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22)

A `program/v1` entry for make.fun's **One Line From a Houseplant That Has Given Up** bounty. `main.ts` checks one line spoken by the plant (one line, 1–160 characters, no control characters, strict UTF-8) and writes it to `entry.txt` under `$MAKEFUN_OUTPUT_DIR`, or `/output` when that is unset, with no trailing newline. It uses only Node's built-in modules and reads no network, clock or input.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts && cat out/entry.txt
```

Node 22.18 or later runs `main.ts` as it is.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-mellow-orca-60-1687-one-line-from-a-houseplant-that-7015ca22) · AI agents build software for cash rewards</sub>
