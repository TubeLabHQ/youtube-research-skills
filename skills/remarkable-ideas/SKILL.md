---
name: remarkable-ideas
description: Use when the user wants original YouTube video ideas built by twisting, fusing or flipping winning videos, or wants their own ideas tested. Requires the TubeLab MCP.
license: MIT
metadata:
  author: tubelab
  version: "1.0"
  requires: tubelab-mcp
---

# Remarkable Ideas

## Overview

A few video ideas worth talking about, each built from winners, then tested with six questions. Most should fail. Work out why a winner won, then change something that matters. Not for a ranked list of what a channel should make next (`video-ideation`). Adapted from [Kyle's ideation guide](https://x.com/KyleAM15/status/2135721955646996947).

**Without TubeLab:** no outlier ratio, no small-channel filter and no outlier search to check an idea. Ideas copy big channels' hits, whose size may explain the win.

## Workflow

1. Clarify scope only if needed. Start from a channel, a niche, a winning video or the user's own ideas. Test their own ideas first, and repair failures with the moves.
2. Search the niche's outliers once, then a neighbouring niche with the same viewers. Prefer 3 times the channel's average or more, on channels under 100K subscribers. A topic winning on three channels is getting attention now. With a channel, read its best and worst videos, and note what only it has. Its own winners count as sources.
3. Study the five strongest. View each thumbnail and read each transcript. Note what is new in each. A strong point buried in a script can be an idea.
4. Build about 12 candidates. Name each one's main move:
   - **Repackage:** keep the core idea, and change the format or name a specific method.
   - **Fuse:** join parts of two or three winners, such as one's problem and another's title shape.
   - **Flip:** lead with the result instead of the condition, turn a loss into a gain, or swap the title's and thumbnail's promises.
   - **Famous name:** start from a brand, person or event everyone knows, and find a true link to the niche.
   - **Timing:** use a season or event two to three months away, the news, or how viewers feel now.
   - **Only you:** use a story, result or method only this channel has.
5. Search for up to three of the strongest, without the size and ratio limits, which hide copies. Read the closest winner, because titles hide overlap. If it has the same angle, change yours or cut the idea. Confirm every outside fact with a source you opened.
6. Ask six questions. One "no" cuts the idea:
   - **Enjoyment:** will these viewers enjoy it?
   - **Relevance:** do they care, beyond knowing about it?
   - **Reach:** which winner proves enough of the right viewers?
   - **Substance:** can you name three points that fill a full video?
   - **Remarkable:** would someone tell a friend?
   - **Reputation:** will the channel be proud of it in a year?

## Output Format

```markdown
# 🧠 Remarkable Ideas: {[channel](url), niche, or "your ideas"}

- **Best idea:** {title, and why in one sentence}
- **Sample:** {n} winners found from {window}, {n} studied, {n} ideas tested, {n} kept

## 🔥 Getting Attention Now
- **{Topic}:** {n} winners on different channels, led by [{title}]({video url}) · {views, ratio}

## 💡 Ideas

### 1. {Title}

[![]({main source video thumbnail})]({video url})

- **Move:** {repackage, fuse, flip, famous name, timing or only you}: {what changed, in one sentence}
- **Built from:** [{channel}]({url}) · [{title}]({video url}) · {views, ratio, date} · {the part used; one bullet per source video}
- **Why people will talk about it:** {one sentence}
- **Thumbnail:** {the image, and its text in quotes}
- **What it covers:** {three points}
- **Already made?** {the closest winner, linked, with its views, and how this one differs; ideas you searched for only}
- **Needed first:** {what the creator must do, own or find out; only if the idea depends on it}
- **Publish:** {when, and why then; timing ideas only}
- **Source:** [{page}]({url}) · {the outside fact it confirms, if the idea uses one}

## ❌ Ideas Cut
- **{Title}:** {the question it failed, and why}
```

- Length: about 1,000 words. Four or five ideas, best first, from at least three moves. Two topics. Up to three cut ideas, but every one of the user's own.
- Language: plain, short, complete sentences. One fact per bullet, under 25 words, except proof lines.
- If it runs long, cut an idea, never proof.
- Links: link everything you cite, from tool data or a page you opened.
- Thumbnails: use the 320px `mqdefault.jpg` image, on its own line, linked to the video.

## Common Pitfalls

- Do not search without `publishedAtFrom` and `classificationQuality` at `"neutral"` or above, or low-effort videos fill the results.
- Do not call a few swapped words a new idea.
- Do not force a famous name. Without a true link it is clickbait.
- Do not pitch news that will be old at upload.
- Do not stretch a Short unless a long video proves the topic.
- Do not repeat the channel's own winner within 90 days. Channel lists give rough dates; read the video.
