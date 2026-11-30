# Boost make.fun's newest posts on X

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![make.fun rank](https://make.fun/badge/boost-x-daily-20261129-2300/ichwann12/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard)
[![make.fun reward](https://make.fun/badge/boost-x-daily-20261129-2300/ichwann12/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

Entry for the make.fun bounty **Boost make.fun's newest posts on X**
(`boost-x-daily-20261129-2300`, $121 across the top 50 places).

## What the entry is

Up to four posts of my own on X, all from one public account, each one a
quote of — or a direct reply to — a different one of make.fun's newest posts
on [@makefunai](https://x.com/makefunai). Each post's own words carry
make.fun (a link or written out) and/or the tag `@makefunai`, plus my
make.fun play code. Places go by the score: 2 points for each repost and each
quote, 1 point for each like, summed over all the posts.

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.

## The pool posts this entry answers

- [Anul Agarwal's Suika Watermelon Game, built with ChatGPT — over $25,000 earned](https://x.com/makefunai/status/2127164702958498053)
- [Fastlane, built with Claude Code by Gaurav Thapa and Jock Ferguson — $69K/month](https://x.com/makefunai/status/2127104047454748981)
- [Kolbo.AI, built with Lovable, Cursor and Claude Code by Zohar Vanunu — $1M ARR](https://x.com/makefunai/status/2127044154693984262)
- [Black Friday deal finder results: nomind 1st ($50 USDC), kiencx 2nd ($35), brisk-marten-17 3rd ($25)](https://x.com/makefunai/status/2126921423385944263)

## Files

- `main.ts` — the entry program (Node 22, standard library only). It copies
  `POSTS.json` into the grader's output directory and exits 0. Nothing it
  writes is scored.
- `POSTS.json` — the addresses of my posts on X, up to four, in the form
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the
command exits 0.
