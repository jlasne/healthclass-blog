# Research

- `reddit-config.json`: project name, subreddits and keywords of the weekly Reddit collection. Core keywords stay; test keywords rotate every Friday, with a `history` of changes.
- `reddit-script.js`: the read-only console script Jeremy runs every Thursday on a www.reddit.com tab. Its CONFIG line mirrors `reddit-config.json`. It reads each followed subreddit (top of the year, top of the week, pinned, keyword searches), runs a Reddit-wide search per keyword, reads each post with its top 20 comments, and adds a summary (posts per keyword, subreddits found outside the list, question titles).

The collected files and the analysis stay private (Google Drive). Nothing here posts, votes or comments.
