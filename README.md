# Agency

A minimal map of little agents. You program their movement and impact reactions, keep the visuals bare, and iterate until interesting behavior shows up.

## Run

```bash
npm install
npm run dev
```

## Where to experiment

- `src/behavior.ts` — `updateAgent` (movement) and `onImpact` (collisions / reactions)
- `src/types.ts` — add fields on `Agent` as rules need them
- `src/world.ts` — spawning, stepping, pair checks

Pause, speed, and agent count are on the page. Reset respawns with the current count.
