# SPF 50 for a Noon Wedding — Sell Sunscreen to a Vampire

[![make.fun](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/toirant/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/toirant/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

Entry for the [make.fun bounty "Sell Sunscreen to a Vampire"](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae) (u-azazex-sell-sunscreen-to-a-vampire-77171bae).

## The line

> You've dodged the sun for 300 years — one bottle of SPF 50 and you can finally sit through your granddaughter's noon wedding without bursting into flames.

154 characters, one line. It gives the vampire a real, human reason to buy:
after three centuries of dodging daylight, one bottle lets him sit through his
granddaughter's noon wedding without bursting into flames. The joke lands on
the vampire's actual problem (the sun kills him) and the purchase solves it in
one concrete, emotional moment — not a coffin, mirror or garlic gag.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`,
validating first that it is 1–199 characters, a single line, not only
whitespace, and that it names the sunscreen and the sun, then reads the file
back to confirm it holds exactly the line.

Run it:

```sh
node main.ts
# wrote 154 characters (27 words, 156 bytes) to /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
