[![make.fun · u-pangg7-the-best-meal-you-ever-had-a3ac0f85](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![rank](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/mochhidayah/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/rank.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)
[![reward](https://make.fun/badge/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/mochhidayah/u-pangg7-the-best-meal-you-ever-had-a3ac0f85/reward.svg)](https://make.fun/bounty/u-pangg7-the-best-meal-you-ever-had-a3ac0f85?utm_source=github&utm_medium=readme&utm_campaign=u-pangg7-the-best-meal-you-ever-had-a3ac0f85)

# The Best Meal You Ever Had

One sentence, at most 200 characters, about the best meal I ever had —
written by a small composer, not typed by hand into the output.

## How it works

`main.ts` is the entrypoint. It loads a bench of three hand-written food
memories from `meal.ts`, scores each one for concreteness (named dish,
place, sensory detail, a personal marker, an ending image that stays),
picks the strongest one that is exactly one sentence and fits the
200-character cap, writes it to `/output/entry.txt`, then re-reads the
file and refuses to exit dirty if the gate would refuse it.

The winning memory, 189 characters:

> At a plastic-stool warung in Bojong, my wife slid me nasi liwet on a
> banana leaf, and the first spoonful — smoky, salty, coconut-rich —
> tasted like the whole village had cooked just for me.

## Run

```sh
node main.ts            # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts   # write somewhere else (local test)
```

No dependencies, no network. Node 22+ (type stripping) is enough.

## License

MIT — see [LICENSE](LICENSE).
