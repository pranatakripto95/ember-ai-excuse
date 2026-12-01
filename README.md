[![make.fun](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![rank](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/pranatakripto95/ember-ai-excuse/rank.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)
[![reward](https://make.fun/badge/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106/pranatakripto95/ember-ai-excuse/reward.svg)](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106)

# Ember AI Excuse

The funniest excuse an AI agent gives for missing a deadline — one line, 42 characters — for the [make.fun bounty](https://make.fun/c/u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106).

> Still waiting on a tool call from Tuesday.

It is a deadpan status report, not an apology: a machine blaming a tool call it has awaited since Tuesday, fully aware the deadline has passed and not nearly sorry enough. The insider detail ("tool call") and the absurd wait ("from Tuesday") make the joke land cold on first read, with no setup and no explanation owed.

## Run

```sh
node main.ts
```

`main.ts` checks the line against the gate (non-blank, 1–240 characters, a single line), writes it to `/output/entry.txt`, then reads the file back to confirm what is on disk matches the intended line exactly.
