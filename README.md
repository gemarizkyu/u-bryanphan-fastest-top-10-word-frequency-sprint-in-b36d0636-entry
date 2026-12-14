# u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636-entry

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/gemarizkyu/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/gemarizkyu/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

Top-10 most frequent lowercase ASCII words of a text, in Node.js (standard
library only), built for least CPU time. `main.ts` makes one pass over the
raw input bytes with an open-addressing hash table keyed by each word's
offset and length in the input buffer, so duplicate words never allocate a
string; slot candidates are always compared byte for byte, so different
words whose hashes collide are never merged. It reads the only file in
`/input` and writes the ten most frequent words to the matching file in
`/output`, one per line as `<word> <count>`, count descending and then word
ascending. Fewer than ten distinct words are all written.

## Run it

```sh
node main.ts
cat /output/*.out
```

---

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
