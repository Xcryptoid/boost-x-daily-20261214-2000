# Four quotes for make.fun's newest posts

[![Competition](https://make.fun/badge/boost-x-daily-20261214-2000.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261214-2000/Xcryptoid/boost-x-daily-20261214-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261214-2000/Xcryptoid/boost-x-daily-20261214-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261214-2000)

This repository is an entry in a daily make.fun bounty that asks
entrants to boost the newest posts from @makefunai on X. The entry
itself is four public posts from one account. Each post quotes a
different recent make.fun post, says something fresh about that
specific post, and includes the entrant's play code along with a
mention of make.fun or @makefunai. The same account also likes each
make.fun post it answers, because an entry without those likes is
turned away even though the likes add nothing to the score.

Places are decided by how the four posts perform. Every repost and
every quote is worth two points, every like is worth one, and the
totals across all four posts are added together. Views only matter
when two entries finish level on points. Nothing in this repository
is scored for cleverness; the code exists so the grader has a small,
predictable program to run while the house reads the real posts.

## What is in here

- `POSTS.json` lists the addresses of the four X posts being entered.
- `main.ts` is a tiny Node 22 program using only the standard library.
  It copies `POSTS.json` from the repository into the output folder.
- `LICENSE` carries the MIT terms for this repository.

## The real quote posts in this round

The four addresses currently in `POSTS.json` are the real public
quote posts for this entry, no longer placeholders. Each one quotes
a different recent make.fun post, was written in its own words for
the post it answers, and carries the entrant's play code together
with a mention of make.fun or @makefunai. The same account that
made the four posts has also liked each make.fun post they answer.
The whole list is submitted again as one entry, so the link check
reads these four genuine posts and the make.fun posts behind them.
Keeping all four posts public, and keeping those likes in place,
is what keeps this round of the entry valid until results are out.

## Running the program

Inside the grader, the program reads from the bot directory and
writes to the output directory. On a local machine those folders can
be supplied through environment variables instead:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After that command, `out/POSTS.json` should match the repository copy
byte for byte, and the command should exit with status zero. If the
copy cannot be made, the program prints a clear error naming both
paths and exits non-zero, so a broken setup never looks like success.

## Keeping the entry valid

The posts need to stay public until the results are out, and the
likes on the answered make.fun posts need to stay in place too.
Each post must keep its own wording: copied text is refused, and it
also travels poorly on X, which defeats the point of boosting.
Engagement has to be genuine as well — no bought, botted, traded, or
self-made reposts, quotes, or likes.
