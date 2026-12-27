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

A few video ideas worth talking about, each built from winners with one clear move, then tested with six questions. Most ideas should fail. Work out why a winner won, then change something that matters. Not for a ranked list of what a channel should make next (`video-ideation`). Adapted from [Kyle's ideation guide](https://x.com/KyleAM15/status/2135721955646996947).

**Without TubeLab:** no outlier ratio, no small-channel filter and no outlier search to check an idea. Ideas copy big channels' hits, whose size may explain the win.

## Workflow

1. Clarify scope only if needed. Start from a channel, a niche, a winning video or the user's own ideas. Test the user's own ideas first, and repair failures with the moves.
2. Search the niche's outliers once, then a neighbouring niche with the same viewers. Prefer 3 times the channel's average or more, on channels under 100K subscribers. A topic winning on three channels is getting attention now. With a channel, read its best videos and note what only it has.
3. Study the five strongest. View each thumbnail and read each transcript. Note what is new in the thumbnail, idea, title and script. A strong point buried in a script can be an idea.
4. Build about 12 candidates, using every move that fits:
   - **Repackage:** keep the core idea, and change the format or name a specific method.
   - **Fuse:** join parts of two or three winners, such as one's problem and another's title shape.
   - **Flip:** lead with the result instead of the condition, turn a loss into a gain, or swap the title's and thumbnail's promises.
   - **Famous name:** start from a brand, person or event everyone knows, and find a true link to the niche.
   - **Timing:** use a season or event two to three months away, the news, or how viewers feel now.
   - **Only you:** use a story, result or method only this channel has.
5. Search for up to three of the strongest, to see whether each is already made and how far it reaches. Confirm every famous name or news link with a source you opened.
6. Ask six questions. One "no" cuts the idea:
   - **Enjoyment:** will these viewers enjoy it?
   - **Relevance:** do they care, beyond knowing about it?
   - **Reach:** are there enough viewers, and the right ones?
   - **Substance:** can you name three points that fill a full video?
   - **Remarkable:** would someone tell a friend?
   - **Reputation:** will the channel be proud of it in a year?

## Output Format

```markdown
# 🧠 Remarkable Ideas: {[channel](url), niche, or "your ideas"}

- **Best idea:** {title, and why in one sentence}
- **Sample:** {n} winners from {window}, {n} ideas tested, {n} kept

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
- **Publish:** {when, and why then; timing ideas only}
- **Source:** [{page}]({url}) · {the fact it confirms; famous names and news only}

## ❌ Ideas Cut
- **{Title}:** {the question it failed, and why}
```

- Length: about 800 words. Five or six ideas, best first, from at least four moves. Two or three topics. Up to four cut ideas, but every one of the user's own.
- Language: plain words and short, complete sentences. One fact per bullet, under 25 words, except titles and proof lines.
- If it runs long, cut whole items, never proof.
- Links: link everything you cite, from tool data or a page you opened.
- Thumbnails: use the 320px `mqdefault.jpg` image, on its own line, linked to the video.

## Common Pitfalls

- Do not search without `publishedAtFrom` and `classificationQuality` at `"neutral"` or above, or low-effort videos fill the results.
- Do not call a few swapped words a new idea. The viewer expects the same video.
- Do not force a famous name. Without a true link it is clickbait, and costs trust.
- Do not pitch news that will be old when the video is ready.
- Do not stretch a winning Short unless a long video proves the topic.
- Do not repeat the channel's own winner within 90 days. Viewers notice.
