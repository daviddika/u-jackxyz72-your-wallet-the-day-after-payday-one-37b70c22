# u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22

[![u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Rank](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/daviddika/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)
[![Reward](https://make.fun/badge/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/daviddika/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22)

An entry for [Your Wallet the Day After Payday: One Honest Line](https://make.fun/bounty/u-jackxyz72-your-wallet-the-day-after-payday-one-37b70c22) on make.fun: one honest line in the wallet's own voice, the day after payday. No generic rent-and-bills lament — the whole paycheck collapses into a humiliating remainder, a loyalty stamp, and one very specific delivery receipt. The wallet is not empty; it is curated, and the evidence is noodles that travelled four blocks.

## The line

> Yesterday I held a whole paycheck; today I'm curated: $4.12, a loyalty stamp, and the receipt for $38 noodles delivered from four blocks away.

(142 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository and writes it to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so repeated runs produce byte-identical output. Before writing, the program validates the gate: non-blank, at most 200 characters, exactly one line.

## Run it

```sh
node main.ts
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
